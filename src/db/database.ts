import fs from 'node:fs';
import path from 'node:path';
import initSqlJs, { type Database, type SqlValue } from 'sql.js';
import { SCHEMA_SQL } from './schema.js';
import { isValidEngine, type RenderEngineId } from './engines.js';

export const DEFAULT_DB_PATH = path.resolve(process.cwd(), 'data', 'studio.db');
export const DEFAULT_BACKUP_DIR = path.resolve(process.cwd(), 'data', 'backups');

export class StudioDB {
  private db: Database;
  public readonly dbPath: string;

  private constructor(db: Database, dbPath: string) {
    this.db = db;
    this.dbPath = dbPath;
  }

  static async open(dbPath: string = DEFAULT_DB_PATH): Promise<StudioDB> {
    const SQL = await initSqlJs();
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });

    let db: Database;
    if (fs.existsSync(dbPath)) {
      const fileBuffer = fs.readFileSync(dbPath);
      db = new SQL.Database(fileBuffer);
    } else {
      db = new SQL.Database();
    }

    db.run(SCHEMA_SQL);
    const instance = new StudioDB(db, dbPath);
    instance.runMigrations();
    instance.save();
    return instance;
  }

  private runMigrations(): void {
    const cols = this.queryAll<{ name: string }>('PRAGMA table_info(projects)');
    if (!cols.some((c) => c.name === 'voice_slug')) {
      this.db.run('ALTER TABLE projects ADD COLUMN voice_slug TEXT');
    }
  }

  save(): void {
    const data = this.db.export();
    const tmpPath = `${this.dbPath}.tmp`;
    fs.writeFileSync(tmpPath, Buffer.from(data));
    fs.renameSync(tmpPath, this.dbPath);
  }

  close(): void {
    this.save();
    this.db.close();
  }

  backup(backupDir: string = DEFAULT_BACKUP_DIR): string {
    fs.mkdirSync(backupDir, { recursive: true });
    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    const backupPath = path.join(backupDir, `studio-${stamp}.db`);
    this.save();
    fs.copyFileSync(this.dbPath, backupPath);
    return backupPath;
  }

  private queryAll<T extends Record<string, unknown>>(sql: string, params: SqlValue[] = []): T[] {
    const stmt = this.db.prepare(sql);
    stmt.bind(params);
    const rows: T[] = [];
    while (stmt.step()) {
      rows.push(stmt.getAsObject() as T);
    }
    stmt.free();
    return rows;
  }

  private queryOne<T extends Record<string, unknown>>(sql: string, params: SqlValue[] = []): T | null {
    const rows = this.queryAll<T>(sql, params);
    return rows[0] ?? null;
  }

  private exec(sql: string, params: SqlValue[] = []): void {
    const stmt = this.db.prepare(sql);
    stmt.run(params);
    stmt.free();
    this.save();
  }

  // --- STYLES ---

  createStyle(input: {
    slug: string;
    name: string;
    description: string;
    category?: string;
    primaryEngine?: RenderEngineId;
    secondaryEngines?: RenderEngineId[];
    hybridAiTool?: string | null;
    notes?: string | null;
  }) {
    const primary = input.primaryEngine ?? 'threejs';
    if (!isValidEngine(primary)) {
      throw new Error(`Motor principal inválido: ${primary}`);
    }
    const secondary = input.secondaryEngines ?? [];
    for (const eng of secondary) {
      if (!isValidEngine(eng)) {
        throw new Error(`Motor secundário inválido: ${eng}`);
      }
    }

    this.exec(
      `INSERT INTO styles (slug, name, description, category, primary_engine, secondary_engines, hybrid_ai_tool, notes)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        input.slug,
        input.name,
        input.description,
        input.category ?? '3d-code',
        primary,
        JSON.stringify(secondary),
        input.hybridAiTool ?? null,
        input.notes ?? null,
      ],
    );
    return this.getStyleBySlug(input.slug);
  }

  listStyles() {
    return this.queryAll('SELECT * FROM styles ORDER BY updated_at DESC, id DESC');
  }

  getStyleBySlug(slug: string) {
    return this.queryOne('SELECT * FROM styles WHERE slug = ?', [slug]);
  }

  updateStyleStatus(slug: string, status: 'draft' | 'refs_ready' | 'guide_ready' | 'skill_ready' | 'archived') {
    this.exec(`UPDATE styles SET status = ?, updated_at = datetime('now') WHERE slug = ?`, [status, slug]);
    return this.getStyleBySlug(slug);
  }

  // --- REFERENCES ---

  addReference(input: {
    styleSlug: string;
    title: string;
    sourceUrl?: string | null;
    localPath?: string | null;
    durationSec?: number | null;
    aspectRatio?: string | null;
    contactSheetPath?: string | null;
    metrics?: Record<string, unknown>;
  }) {
    const style = this.getStyleBySlug(input.styleSlug);
    if (!style) throw new Error(`Estilo não encontrado: ${input.styleSlug}`);

    this.exec(
      `INSERT INTO style_references (style_id, title, source_url, local_path, duration_sec, aspect_ratio, contact_sheet_path, metrics_json)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        style.id as number,
        input.title,
        input.sourceUrl ?? null,
        input.localPath ?? null,
        input.durationSec ?? null,
        input.aspectRatio ?? null,
        input.contactSheetPath ?? null,
        JSON.stringify(input.metrics ?? {}),
      ],
    );

    if (style.status === 'draft') {
      this.updateStyleStatus(input.styleSlug, 'refs_ready');
    }
    return this.listReferences(input.styleSlug);
  }

  listReferences(styleSlug: string) {
    const style = this.getStyleBySlug(styleSlug);
    if (!style) throw new Error(`Estilo não encontrado: ${styleSlug}`);
    return this.queryAll('SELECT * FROM style_references WHERE style_id = ? ORDER BY id ASC', [style.id as number]);
  }

  // --- GUIDES ---

  registerGuide(input: {
    styleSlug: string;
    filePath: string;
    measuredMetrics?: Record<string, unknown>;
    checklist?: string[];
    validated?: boolean;
  }) {
    const style = this.getStyleBySlug(input.styleSlug);
    if (!style) throw new Error(`Estilo não encontrado: ${input.styleSlug}`);

    const last = this.queryOne<{ max_v: number | null }>(
      'SELECT MAX(version) as max_v FROM style_guides WHERE style_id = ?',
      [style.id as number],
    );
    const nextVersion = (last?.max_v ?? 0) + 1;

    this.exec(
      `INSERT INTO style_guides (style_id, version, file_path, measured_metrics_json, checklist_json, validated)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        style.id as number,
        nextVersion,
        input.filePath,
        JSON.stringify(input.measuredMetrics ?? {}),
        JSON.stringify(input.checklist ?? []),
        input.validated ? 1 : 0,
      ],
    );
    this.updateStyleStatus(input.styleSlug, 'guide_ready');
    return this.queryOne('SELECT * FROM style_guides WHERE style_id = ? AND version = ?', [
      style.id as number,
      nextVersion,
    ]);
  }

  // --- SKILLS ---

  registerSkill(input: { styleSlug: string; skillName: string; skillDir: string; guideVersion?: number | null }) {
    const style = this.getStyleBySlug(input.styleSlug);
    if (!style) throw new Error(`Estilo não encontrado: ${input.styleSlug}`);

    const existing = this.queryOne<{ id: number; version: number }>(
      'SELECT id, version FROM style_skills WHERE style_id = ?',
      [style.id as number],
    );

    if (existing) {
      this.exec(
        `UPDATE style_skills
         SET skill_name = ?, skill_dir = ?, version = ?, guide_version = ?, updated_at = datetime('now')
         WHERE id = ?`,
        [input.skillName, input.skillDir, existing.version + 1, input.guideVersion ?? null, existing.id],
      );
    } else {
      this.exec(
        `INSERT INTO style_skills (style_id, skill_name, skill_dir, version, guide_version)
         VALUES (?, ?, ?, 1, ?)`,
        [style.id as number, input.skillName, input.skillDir, input.guideVersion ?? null],
      );
    }

    this.updateStyleStatus(input.styleSlug, 'skill_ready');
    return this.queryOne('SELECT * FROM style_skills WHERE style_id = ?', [style.id as number]);
  }

  // --- PROJECTS ---

  createProject(input: {
    slug: string;
    title: string;
    styleSlug?: string | null;
    platform?: 'shorts' | 'reels' | 'tiktok' | 'youtube' | 'custom';
    aspectRatio?: string;
    targetDurationSec?: number;
    renderEngines?: RenderEngineId[];
    brief?: string | null;
    projectDir: string;
  }) {
    let styleId: number | null = null;
    if (input.styleSlug) {
      const style = this.getStyleBySlug(input.styleSlug);
      if (!style) throw new Error(`Estilo não encontrado: ${input.styleSlug}`);
      styleId = style.id as number;
    }

    const engines = input.renderEngines ?? ['threejs'];
    for (const eng of engines) {
      if (!isValidEngine(eng)) throw new Error(`Motor inválido: ${eng}`);
    }

    this.exec(
      `INSERT INTO projects (slug, title, style_id, platform, aspect_ratio, target_duration_sec, render_engines_json, brief, project_dir)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        input.slug,
        input.title,
        styleId,
        input.platform ?? 'shorts',
        input.aspectRatio ?? '9:16',
        input.targetDurationSec ?? 15,
        JSON.stringify(engines),
        input.brief ?? null,
        input.projectDir,
      ],
    );
    return this.queryOne('SELECT * FROM projects WHERE slug = ?', [input.slug]);
  }

  listProjects() {
    return this.queryAll(
      `SELECT p.*, s.slug as style_slug, s.name as style_name
       FROM projects p
       LEFT JOIN styles s ON p.style_id = s.id
       ORDER BY p.updated_at DESC, p.id DESC`,
    );
  }

  // --- QA REVIEWS ---

  addQaReview(input: {
    projectSlug: string;
    contactSheetPath?: string | null;
    issues: string[];
    fixesApplied?: string[];
    approved?: boolean;
    lessonLearned?: string | null;
  }) {
    const project = this.queryOne<{ id: number }>('SELECT id FROM projects WHERE slug = ?', [input.projectSlug]);
    if (!project) throw new Error(`Projeto não encontrado: ${input.projectSlug}`);

    const last = this.queryOne<{ max_i: number | null }>(
      'SELECT MAX(iteration) as max_i FROM qa_reviews WHERE project_id = ?',
      [project.id],
    );
    const nextIter = (last?.max_i ?? 0) + 1;

    this.exec(
      `INSERT INTO qa_reviews (project_id, iteration, contact_sheet_path, issues_json, fixes_applied_json, approved, lesson_learned)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        project.id,
        nextIter,
        input.contactSheetPath ?? null,
        JSON.stringify(input.issues),
        JSON.stringify(input.fixesApplied ?? []),
        input.approved ? 1 : 0,
        input.lessonLearned ?? null,
      ],
    );
    return this.queryOne('SELECT * FROM qa_reviews WHERE project_id = ? AND iteration = ?', [project.id, nextIter]);
  }

  // --- VOICE PROFILES ---

  upsertVoiceProfile(input: {
    slug: string;
    name: string;
    provider?: 'edge-tts' | 'local-clone' | 'elevenlabs' | 'windows-sapi';
    voiceId: string;
    language?: string;
    rate?: string;
    pitch?: string;
    samplePath?: string | null;
    isDefault?: boolean;
    notes?: string | null;
  }) {
    if (input.isDefault) {
      this.exec('UPDATE voice_profiles SET is_default = 0');
    }
    const existing = this.getVoiceBySlug(input.slug);
    if (existing) {
      this.exec(
        `UPDATE voice_profiles
         SET name = ?, provider = ?, voice_id = ?, language = ?, rate = ?, pitch = ?, sample_path = ?, is_default = ?, notes = ?, updated_at = datetime('now')
         WHERE slug = ?`,
        [
          input.name,
          input.provider ?? (existing.provider as string),
          input.voiceId,
          input.language ?? (existing.language as string),
          input.rate ?? (existing.rate as string),
          input.pitch ?? (existing.pitch as string),
          input.samplePath ?? (existing.sample_path as string | null),
          input.isDefault ? 1 : (existing.is_default as number),
          input.notes ?? (existing.notes as string | null),
          input.slug,
        ],
      );
    } else {
      this.exec(
        `INSERT INTO voice_profiles (slug, name, provider, voice_id, language, rate, pitch, sample_path, is_default, notes)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          input.slug,
          input.name,
          input.provider ?? 'edge-tts',
          input.voiceId,
          input.language ?? 'pt-PT',
          input.rate ?? '+0%',
          input.pitch ?? '+0Hz',
          input.samplePath ?? null,
          input.isDefault ? 1 : 0,
          input.notes ?? null,
        ],
      );
    }
    return this.getVoiceBySlug(input.slug);
  }

  listVoiceProfiles() {
    return this.queryAll('SELECT * FROM voice_profiles ORDER BY is_default DESC, language ASC, slug ASC');
  }

  getVoiceBySlug(slug: string) {
    return this.queryOne<{
      id: number;
      slug: string;
      name: string;
      provider: 'edge-tts' | 'local-clone' | 'elevenlabs' | 'windows-sapi';
      voice_id: string;
      language: string;
      rate: string;
      pitch: string;
      sample_path: string | null;
      is_default: number;
      notes: string | null;
    }>('SELECT * FROM voice_profiles WHERE slug = ?', [slug]);
  }

  getDefaultVoiceProfile() {
    return (
      this.queryOne<{
        id: number;
        slug: string;
        name: string;
        provider: 'edge-tts' | 'local-clone' | 'elevenlabs' | 'windows-sapi';
        voice_id: string;
        language: string;
        rate: string;
        pitch: string;
        sample_path: string | null;
        is_default: number;
        notes: string | null;
      }>('SELECT * FROM voice_profiles WHERE is_default = 1 LIMIT 1') ??
      this.queryOne<{
        id: number;
        slug: string;
        name: string;
        provider: 'edge-tts' | 'local-clone' | 'elevenlabs' | 'windows-sapi';
        voice_id: string;
        language: string;
        rate: string;
        pitch: string;
        sample_path: string | null;
        is_default: number;
        notes: string | null;
      }>('SELECT * FROM voice_profiles ORDER BY id ASC LIMIT 1')
    );
  }

  setDefaultVoice(slug: string) {
    const voice = this.getVoiceBySlug(slug);
    if (!voice) throw new Error(`Perfil de voz não encontrado: ${slug}`);
    this.exec('UPDATE voice_profiles SET is_default = 0');
    this.exec(`UPDATE voice_profiles SET is_default = 1, updated_at = datetime('now') WHERE slug = ?`, [slug]);
    return this.getVoiceBySlug(slug);
  }

  deleteVoiceProfile(slug: string) {
    this.exec('DELETE FROM voice_profiles WHERE slug = ?', [slug]);
  }

  pruneLocalCloneVoicesExcept(keepSlugs: string[]) {
    const existing = this.queryAll<{ slug: string }>(
      `SELECT slug FROM voice_profiles WHERE provider = 'local-clone'`,
    );
    for (const row of existing) {
      if (!keepSlugs.includes(row.slug)) {
        this.deleteVoiceProfile(row.slug);
      }
    }
  }

  seedDefaultPortugueseVoices() {
    const presets = [
      {
        slug: 'duarte-pt',
        name: 'Duarte (PT-PT · Masculina Neural)',
        provider: 'edge-tts' as const,
        voiceId: 'pt-PT-DuarteNeural',
        language: 'pt-PT',
        rate: '+4%',
        pitch: '+0Hz',
        isDefault: true,
        notes: 'Ótima para documentários 3D, curiosidades e narração clara em Português Europeu.',
      },
      {
        slug: 'raquel-pt',
        name: 'Raquel (PT-PT · Feminina Neural)',
        provider: 'edge-tts' as const,
        voiceId: 'pt-PT-RaquelNeural',
        language: 'pt-PT',
        rate: '+2%',
        pitch: '+0Hz',
        isDefault: false,
        notes: 'Narração expressiva e moderna em Português Europeu.',
      },
      {
        slug: 'antonio-br',
        name: 'Antônio (PT-BR · Masculina Neural)',
        provider: 'edge-tts' as const,
        voiceId: 'pt-BR-AntonioNeural',
        language: 'pt-BR',
        rate: '+5%',
        pitch: '+0Hz',
        isDefault: false,
        notes: 'Clássica de canais dark / documentários virais em Português do Brasil.',
      },
      {
        slug: 'francisca-br',
        name: 'Francisca (PT-BR · Feminina Neural)',
        provider: 'edge-tts' as const,
        voiceId: 'pt-BR-FranciscaNeural',
        language: 'pt-BR',
        rate: '+3%',
        pitch: '+0Hz',
        isDefault: false,
        notes: 'Clara e dinâmica para explainers e Reels/Shorts em Português do Brasil.',
      },
      {
        slug: 'thalita-br',
        name: 'Thalita Multilingual (PT-BR · Natural)',
        provider: 'edge-tts' as const,
        voiceId: 'pt-BR-ThalitaMultilingualNeural',
        language: 'pt-BR',
        rate: '+2%',
        pitch: '+0Hz',
        isDefault: false,
        notes: 'Voz neural multilíngue muito natural (lida bem com termos técnicos em inglês).',
      },
    ];
    const hasAnyDefault = Boolean(this.queryOne('SELECT id FROM voice_profiles WHERE is_default = 1'));
    for (const p of presets) {
      this.upsertVoiceProfile({
        ...p,
        isDefault: hasAnyDefault ? false : p.isDefault,
      });
    }
    return this.listVoiceProfiles();
  }

  // --- SUMMARY ---

  getStats() {
    const count = (table: string) =>
      (this.queryOne<{ c: number }>(`SELECT COUNT(*) as c FROM ${table}`)?.c ?? 0);

    return {
      dbPath: this.dbPath,
      styles: count('styles'),
      references: count('style_references'),
      guides: count('style_guides'),
      skills: count('style_skills'),
      voices: count('voice_profiles'),
      projects: count('projects'),
      qaReviews: count('qa_reviews'),
    };
  }
}
