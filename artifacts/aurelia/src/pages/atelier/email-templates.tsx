import { useEffect, useState, useCallback, useRef } from "react";
import {
  ChevronDown, ChevronUp, Check, AlertCircle,
  RefreshCw, RotateCcw, Eye, EyeOff,
} from "lucide-react";
import { atelierFetch } from "@/lib/atelierAuth";

interface TemplateRecord {
  key: string;
  label: string;
  subject: string;
  html: string;
  text: string;
  customized: boolean;
  updatedAt: string | null;
}

type SaveState = "idle" | "saving" | "saved" | "error";

// ── Sample token values shown in the preview ──────────────────────────────────

const INQUIRY_SAMPLES: Record<string, string> = {
  firstName: "Alexandra",
  eventType: "Destination Wedding",
  eventDate: "15 September 2026",
  guests: "120",
  location: "Lake Como, Italy",
  siteName: "Aurelia & Co.",
};

const NEWSLETTER_SAMPLES: Record<string, string> = {
  email: "alexandra@example.com",
  siteName: "Aurelia & Co.",
};

function getSamples(key: string): Record<string, string> {
  return key === "newsletter-welcome" ? NEWSLETTER_SAMPLES : INQUIRY_SAMPLES;
}

function renderPreview(html: string, samples: Record<string, string>): string {
  return html.replace(/\{\{(\w+)\}\}/g, (_, k: string) => samples[k] ?? `{{${k}}}`);
}

// ── Small UI helpers ──────────────────────────────────────────────────────────

function Label({ children }: { children: React.ReactNode }) {
  return (
    <label className="block text-[10px] uppercase tracking-[0.2em] text-foreground/40 mb-1.5">
      {children}
    </label>
  );
}

function TokenHint({ tokens }: { tokens: string[] }) {
  return (
    <p className="text-[10px] text-foreground/30 mt-1">
      Tokens:{" "}
      {tokens.map((t) => (
        <code key={t} className="font-mono text-foreground/40 mx-0.5">{`{{${t}}}`}</code>
      ))}
    </p>
  );
}

// ── HTML preview iframe ───────────────────────────────────────────────────────

function HtmlPreview({ html, samples }: { html: string; samples: Record<string, string> }) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const rendered = renderPreview(html, samples);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;
    const doc = iframe.contentDocument ?? iframe.contentWindow?.document;
    if (!doc) return;
    doc.open();
    doc.write(rendered);
    doc.close();

    // Auto-height: resize to content after paint
    const resize = () => {
      try {
        const h = doc.documentElement?.scrollHeight ?? 500;
        iframe.style.height = `${Math.max(300, h)}px`;
      } catch {
        iframe.style.height = "500px";
      }
    };
    setTimeout(resize, 80);
  }, [rendered]);

  return (
    <div className="border border-[#e8e5df] rounded overflow-hidden bg-[#F3F3F3]">
      <div className="px-3 py-1.5 bg-[#f0ede8] border-b border-[#e8e5df] flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full bg-[#e8e5df]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#e8e5df]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#e8e5df]" />
        <span className="text-[9px] uppercase tracking-widest text-foreground/30 ml-2">
          Email Preview — sample tokens applied
        </span>
      </div>
      <iframe
        ref={iframeRef}
        title="Email preview"
        sandbox="allow-same-origin"
        className="w-full border-0"
        style={{ height: 500 }}
      />
    </div>
  );
}

// ── Template editor accordion ─────────────────────────────────────────────────

interface TemplateEditorProps {
  record: TemplateRecord;
  tokens: string[];
  onSaved: (key: string, updated: Pick<TemplateRecord, "subject" | "html" | "text">) => void;
}

function TemplateEditor({ record, tokens, onSaved }: TemplateEditorProps) {
  const [open, setOpen] = useState(false);
  const [subject, setSubject] = useState(record.subject);
  const [html, setHtml] = useState(record.html);
  const [text, setText] = useState(record.text);
  const [saveState, setSaveState] = useState<SaveState>("idle");
  const [saveError, setSaveError] = useState("");
  const [previewOpen, setPreviewOpen] = useState(false);

  const samples = getSamples(record.key);

  useEffect(() => {
    setSubject(record.subject);
    setHtml(record.html);
    setText(record.text);
  }, [record.subject, record.html, record.text]);

  const dirty = subject !== record.subject || html !== record.html || text !== record.text;

  async function handleSave() {
    if (saveState === "saving") return;
    setSaveState("saving");
    setSaveError("");
    try {
      await atelierFetch(`/email-templates/${record.key}`, {
        method: "PUT",
        body: JSON.stringify({ subject, html, text }),
      });
      setSaveState("saved");
      onSaved(record.key, { subject, html, text });
      setTimeout(() => setSaveState("idle"), 3000);
    } catch (err) {
      setSaveState("error");
      setSaveError(err instanceof Error ? err.message : "Could not save");
      setTimeout(() => setSaveState("idle"), 4000);
    }
  }

  function handleReset() {
    setSubject(record.subject);
    setHtml(record.html);
    setText(record.text);
    setPreviewOpen(false);
  }

  const saveLabel = { idle: "Save Template", saving: "Saving…", saved: "Saved", error: "Error" };
  const SaveIcon =
    saveState === "saving" ? <RefreshCw className="w-3.5 h-3.5 animate-spin" />
    : saveState === "saved" ? <Check className="w-3.5 h-3.5" />
    : saveState === "error" ? <AlertCircle className="w-3.5 h-3.5" />
    : null;

  return (
    <div className="bg-white border border-[#e8e5df]">
      {/* Accordion header */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-[#faf9f7] transition-colors"
      >
        <div className="flex items-center gap-3">
          <div>
            <p className="text-sm font-medium text-foreground/80">{record.label}</p>
            <p className="text-[10px] uppercase tracking-widest text-foreground/30 mt-0.5">
              {record.key}
            </p>
          </div>
          {record.customized ? (
            <span className="text-[9px] uppercase tracking-widest bg-[#003D68]/10 text-[#003D68] px-2 py-0.5 rounded">
              Customised
            </span>
          ) : (
            <span className="text-[9px] uppercase tracking-widest bg-[#f0ede8] text-foreground/40 px-2 py-0.5 rounded">
              Built-in default
            </span>
          )}
        </div>
        {open
          ? <ChevronUp className="w-4 h-4 text-foreground/30 shrink-0" />
          : <ChevronDown className="w-4 h-4 text-foreground/30 shrink-0" />}
      </button>

      {/* Editor body */}
      {open && (
        <div className="border-t border-[#e8e5df] px-6 py-5 flex flex-col gap-5">

          {/* Subject */}
          <div>
            <Label>Subject Line</Label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full border border-[#e8e5df] bg-[#faf9f7] px-3 py-2 text-sm text-foreground/70 focus:outline-none focus:border-foreground/30 rounded transition-colors"
            />
            <TokenHint tokens={tokens} />
          </div>

          {/* HTML body + preview toggle */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <Label>HTML Body</Label>
              <button
                type="button"
                onClick={() => setPreviewOpen((p) => !p)}
                className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-foreground/40 hover:text-[#003D68] transition-colors"
              >
                {previewOpen
                  ? <><EyeOff className="w-3 h-3" /> Hide preview</>
                  : <><Eye className="w-3 h-3" /> Preview</>}
              </button>
            </div>

            {previewOpen && (
              <div className="mb-3">
                <HtmlPreview html={html} samples={samples} />
              </div>
            )}

            <textarea
              value={html}
              onChange={(e) => setHtml(e.target.value)}
              rows={18}
              className="w-full border border-[#e8e5df] bg-[#faf9f7] px-3 py-2 text-[11px] font-mono text-foreground/60 focus:outline-none focus:border-foreground/30 rounded transition-colors resize-y leading-relaxed"
            />
            <TokenHint tokens={tokens} />
          </div>

          {/* Plain text */}
          <div>
            <Label>Plain Text Fallback</Label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={8}
              className="w-full border border-[#e8e5df] bg-[#faf9f7] px-3 py-2 text-sm text-foreground/60 focus:outline-none focus:border-foreground/30 rounded transition-colors resize-y leading-relaxed"
            />
            <TokenHint tokens={tokens} />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 flex-wrap">
            <button
              onClick={handleSave}
              disabled={saveState === "saving"}
              className={`flex items-center gap-2 px-5 py-2 text-[10px] uppercase tracking-widest border rounded transition-all duration-150 disabled:opacity-50
                ${saveState === "saved"
                  ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                  : saveState === "error"
                  ? "border-red-300 bg-red-50 text-red-600"
                  : "border-[#0f0e0c] bg-[#0f0e0c] text-white hover:bg-[#0f0e0c]/80"}`}
            >
              {SaveIcon}
              {saveLabel[saveState]}
            </button>

            {dirty && saveState === "idle" && (
              <button
                onClick={handleReset}
                className="flex items-center gap-1.5 px-4 py-2 text-[10px] uppercase tracking-widest border border-[#e8e5df] text-foreground/40 hover:text-foreground/60 rounded transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                Discard changes
              </button>
            )}

            {saveState === "saved" && (
              <p className="text-xs text-emerald-600">Template saved and active.</p>
            )}
            {saveState === "error" && saveError && (
              <p className="text-xs text-red-500">{saveError}</p>
            )}
          </div>

          {record.updatedAt && (
            <p className="text-[10px] text-foreground/25">
              Last saved:{" "}
              {new Date(record.updatedAt).toLocaleString("en-US", {
                dateStyle: "medium",
                timeStyle: "short",
              })}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

const INQUIRY_TOKENS = ["firstName", "eventType", "eventDate", "guests", "location", "siteName"];
const NEWSLETTER_TOKENS = ["email", "siteName"];

function templateTokens(key: string): string[] {
  return key === "newsletter-welcome" ? NEWSLETTER_TOKENS : INQUIRY_TOKENS;
}

export default function AtelierEmailTemplates() {
  const [templates, setTemplates] = useState<TemplateRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError("");
    try {
      const data = await atelierFetch<{ templates: TemplateRecord[] }>("/email-templates");
      setTemplates(data.templates);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : "Could not load templates");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  function handleSaved(key: string, updated: Pick<TemplateRecord, "subject" | "html" | "text">) {
    setTemplates((prev) =>
      prev.map((t) =>
        t.key === key
          ? { ...t, ...updated, customized: true, updatedAt: new Date().toISOString() }
          : t,
      ),
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <p className="text-[10px] uppercase tracking-[0.3em] text-foreground/40 mb-1">Configuration</p>
        <h2 className="font-serif text-2xl text-foreground/80">Email Templates</h2>
        <p className="text-xs text-foreground/40 mt-2 leading-relaxed">
          Customise the auto-reply emails sent after enquiries and newsletter sign-ups.
          Use <code className="font-mono text-foreground/50">{"{{token}}"}</code> placeholders —
          replaced with live data at send time. Built-in defaults apply when no customisation is saved.
          Click <strong className="font-medium text-foreground/50">Preview</strong> inside any template
          to see a rendered email with sample values.
        </p>
      </div>

      {loading && (
        <div className="bg-white border border-[#e8e5df] p-12 text-center">
          <p className="text-[10px] uppercase tracking-widest text-foreground/30">Loading…</p>
        </div>
      )}

      {!loading && loadError && (
        <div className="bg-white border border-red-200 p-6 text-center">
          <p className="text-sm text-red-500">{loadError}</p>
          <button
            onClick={load}
            className="mt-3 text-[10px] uppercase tracking-widest text-foreground/40 hover:text-foreground/70 transition-colors"
          >
            Try again
          </button>
        </div>
      )}

      {!loading && !loadError && (
        <div className="flex flex-col gap-3">
          {templates.map((tpl) => (
            <TemplateEditor
              key={tpl.key}
              record={tpl}
              tokens={templateTokens(tpl.key)}
              onSaved={handleSaved}
            />
          ))}
        </div>
      )}

      <div className="mt-6 bg-white border border-[#e8e5df] p-5">
        <p className="text-[10px] uppercase tracking-[0.3em] text-foreground/40 mb-3">Token Reference</p>
        <div className="grid sm:grid-cols-2 gap-3 text-[11px]">
          <div>
            <p className="text-foreground/50 font-medium mb-1">Inquiry templates</p>
            {INQUIRY_TOKENS.map((t) => (
              <p key={t} className="font-mono text-foreground/40 leading-relaxed">{`{{${t}}}`}</p>
            ))}
          </div>
          <div>
            <p className="text-foreground/50 font-medium mb-1">Newsletter template</p>
            {NEWSLETTER_TOKENS.map((t) => (
              <p key={t} className="font-mono text-foreground/40 leading-relaxed">{`{{${t}}}`}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
