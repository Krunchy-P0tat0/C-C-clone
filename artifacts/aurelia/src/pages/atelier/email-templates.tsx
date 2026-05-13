import { useEffect, useState, useCallback } from "react";
import { ChevronDown, ChevronUp, Check, AlertCircle, RefreshCw, RotateCcw } from "lucide-react";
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
      Available tokens:{" "}
      {tokens.map((t) => (
        <code key={t} className="font-mono text-foreground/40 mx-0.5">{`{{${t}}}`}</code>
      ))}
    </p>
  );
}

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

  useEffect(() => {
    setSubject(record.subject);
    setHtml(record.html);
    setText(record.text);
  }, [record.subject, record.html, record.text]);

  const dirty =
    subject !== record.subject || html !== record.html || text !== record.text;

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
  }

  const saveLabel = { idle: "Save Template", saving: "Saving…", saved: "Saved", error: "Error" };
  const SaveIcon =
    saveState === "saving" ? (
      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
    ) : saveState === "saved" ? (
      <Check className="w-3.5 h-3.5" />
    ) : saveState === "error" ? (
      <AlertCircle className="w-3.5 h-3.5" />
    ) : null;

  return (
    <div className="bg-white border border-[#e8e5df]">
      {/* Header row */}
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
        {open ? (
          <ChevronUp className="w-4 h-4 text-foreground/30 shrink-0" />
        ) : (
          <ChevronDown className="w-4 h-4 text-foreground/30 shrink-0" />
        )}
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

          {/* HTML */}
          <div>
            <Label>HTML Body</Label>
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
                  : "border-[#0f0e0c] bg-[#0f0e0c] text-white hover:bg-[#0f0e0c]/80"
                }`}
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
        <p className="text-[10px] uppercase tracking-[0.3em] text-foreground/40 mb-1">
          Configuration
        </p>
        <h2 className="font-serif text-2xl text-foreground/80">Email Templates</h2>
        <p className="text-xs text-foreground/40 mt-2 leading-relaxed">
          Customise the auto-reply emails sent after enquiries and newsletter sign-ups.
          Use <code className="font-mono text-foreground/50">{"{{token}}"}</code> placeholders
          — they are replaced with live data at send time.
          When no customisation is saved, the built-in default is used.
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
