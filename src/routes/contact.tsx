import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Clock, MessageSquare, Upload, X } from "lucide-react";
import { btn, fieldClass } from "@/lib/ui";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact · Axiom Research" }] }),
  component: ContactPage,
});

type FileItem = { name: string; size: number };

function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [inquiry, setInquiry] = useState("");
  const [files, setFiles] = useState<FileItem[]>([]);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function addFiles(list: FileList | null) {
    if (!list) return;
    const next = [...files];
    for (const file of Array.from(list)) {
      if (next.length >= 5) break;
      if (file.size > 8 * 1024 * 1024) {
        setError("Each file needs to be under 8 MB.");
        continue;
      }
      next.push({ name: file.name, size: file.size });
    }
    setFiles(next);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.includes("@") || !subject.trim() || inquiry.trim().length < 8) {
      setError("Add your name, a real email, a subject, and a short note.");
      return;
    }
    const entry = {
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      inquiry: inquiry.trim(),
      files: files.map((f) => f.name),
      at: Date.now(),
    };
    const prev = JSON.parse(localStorage.getItem("axiom-contact-v1") || "[]") as unknown[];
    localStorage.setItem("axiom-contact-v1", JSON.stringify([entry, ...prev].slice(0, 20)));
    setSent(true);
  }

  if (sent) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="font-serif text-5xl">Got it.</h1>
        <p className="mt-3 text-ink/70">We’ll reply to {email} within one business day.</p>
        <button
          type="button"
          className={btn("line", "mt-6")}
          onClick={() => {
            setSent(false);
            setName("");
            setEmail("");
            setSubject("");
            setInquiry("");
            setFiles([]);
            setError("");
          }}
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-[280px_1fr]">
      <div>
        <h1 className="font-serif text-5xl">Get in touch</h1>
        <p className="mt-3 text-sm text-ink/70">A person reads these. One business day, usually faster.</p>
        <ul className="mt-8 space-y-3">
          <Info icon={<Mail className="h-4 w-4" />} title="Email" body="support@axiomresearch.com" />
          <Info icon={<Clock className="h-4 w-4" />} title="Hours" body="Monday–Friday, 9–5 CT" />
          <Info icon={<MessageSquare className="h-4 w-4" />} title="Orders" body="Include the order number in the subject." />
        </ul>
      </div>
      <form onSubmit={submit} className="rounded-3xl border border-line bg-card p-5 sm:p-8">
        <label className="block text-sm font-medium">
          Full name
          <input value={name} onChange={(e) => setName(e.target.value)} className={fieldClass + " mt-1 h-12"} required />
        </label>
        <label className="mt-4 block text-sm font-medium">
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={fieldClass + " mt-1 h-12"}
            required
          />
        </label>
        <label className="mt-4 block text-sm font-medium">
          Subject
          <input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Order AX10428 — certificate"
            className={fieldClass + " mt-1 h-12"}
            required
          />
        </label>
        <label className="mt-4 block text-sm font-medium">
          Inquiry
          <textarea
            value={inquiry}
            onChange={(e) => setInquiry(e.target.value)}
            className={fieldClass + " mt-1 min-h-36 py-3"}
            required
          />
        </label>
        <div className="mt-4">
          <p className="text-sm font-medium">Documents</p>
          <label className="mt-1 flex cursor-pointer flex-col items-center rounded-2xl border border-dashed border-line px-4 py-8 text-center text-sm text-ink/70">
            <Upload className="mb-2 h-5 w-5" />
            Drop files or browse. Up to 5. PDF, PNG, or JPG.
            <input
              type="file"
              multiple
              accept=".pdf,.png,.jpg,.jpeg,.webp,application/pdf,image/png,image/jpeg"
              className="sr-only"
              onChange={(e) => addFiles(e.target.files)}
            />
          </label>
          {files.length > 0 ? (
            <ul className="mt-3 space-y-2">
              {files.map((file) => (
                <li key={file.name} className="flex items-center justify-between rounded-xl bg-paper px-3 py-2 text-sm">
                  <span className="truncate">{file.name}</span>
                  <button
                    type="button"
                    aria-label={`Remove ${file.name}`}
                    onClick={() => setFiles(files.filter((f) => f !== file))}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        {error ? <p className="mt-3 text-sm text-pine">{error}</p> : null}
        <button type="submit" className={btn("solid", "mt-6 w-full")}>
          Submit
        </button>
      </form>
    </div>
  );
}

function Info({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return (
    <li className="rounded-2xl border border-line bg-card p-4">
      <p className="flex items-center gap-2 text-sm font-medium">
        {icon}
        {title}
      </p>
      <p className="mt-1 text-sm text-ink/70">{body}</p>
    </li>
  );
}
