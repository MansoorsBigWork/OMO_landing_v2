import { Suspense, useEffect, useState } from "react";
import { Link, Navigate, useOutletContext, useParams } from "react-router";
import { RouteTransitionProvider } from "./shared/components/RouteTransition";
import { clearProgress, loadProgress, startPreview } from "./shared/lib/progressStore";
import { findOmoship, localizeOmoship } from "./index";
import { useCopy, useLang, type Translations } from "../a11y/i18n";
import PortalBar from "../components/PortalBar.jsx";
import "./shared/styles/app.css";

/* Mounts one course at /portal/omoships/:slug/*. It sits inside
   RequireAuth, so the signed-in user comes from the outlet context. The
   student's progress rows are loaded before any course page renders, so
   the pages can read them synchronously. Anyone who isn't a student (an
   employer opening their OMOship) gets a preview: the course works the same,
   but nothing they do is saved. */

interface PortalContext {
  user: { id: string; email: string; fullName: string; firstName: string; role: string };
  signOut: () => void;
}

interface ShellCopy {
  skip: string;
  errorTitle: string;
  errorLead: string;
  portalLink: string;
  preview: string;
}

const shellCopy: Translations<ShellCopy> = {
  en: {
    skip: "Skip to content",
    errorTitle: "We couldn’t load your progress",
    errorLead: "Your work is safe, but this page could not reach it. Check your connection and try again.",
    portalLink: "Back to your portal",
    preview: "Preview: you’re seeing the course as students do. Nothing you do here is saved or scored.",
  },
  fr: {
    skip: "Aller au contenu",
    errorTitle: "Nous n’avons pas pu charger votre progression",
    errorLead: "Votre travail est en sécurité, mais cette page n’a pas pu y accéder. Vérifiez votre connexion et réessayez.",
    portalLink: "Retour à votre portail",
    preview: "Aperçu : vous voyez le cours comme les étudiants le voient. Rien de ce que vous faites ici n’est enregistré ni évalué.",
  },
  de: {
    skip: "Zum Inhalt springen",
    errorTitle: "Wir konnten Ihren Fortschritt nicht laden",
    errorLead: "Ihre Arbeit ist sicher, aber diese Seite konnte sie nicht abrufen. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.",
    portalLink: "Zurück zu Ihrem Portal",
    preview: "Vorschau: Sie sehen den Kurs so, wie Studierende ihn sehen. Nichts, was Sie hier tun, wird gespeichert oder bewertet.",
  },
  ar: {
    skip: "انتقل إلى المحتوى",
    errorTitle: "تعذّر تحميل تقدّمك",
    errorLead: "عملك محفوظ، لكن هذه الصفحة لم تتمكن من الوصول إليه. تحقق من اتصالك وحاول مرة أخرى.",
    portalLink: "العودة إلى بوابتك",
    preview: "معاينة: أنت ترى الدورة كما يراها الطلاب. لا يُحفظ أي شيء تفعله هنا ولا يُقيَّم.",
  },
  "zh-Hans": {
    skip: "跳到正文",
    errorTitle: "无法加载你的学习进度",
    errorLead: "你的作品是安全的，但此页面无法读取。请检查网络连接后重试。",
    portalLink: "返回你的门户",
    preview: "预览：你看到的是学生视角的课程。你在这里的任何操作都不会被保存或评分。",
  },
};

export default function CourseShell() {
  const { slug = "" } = useParams();
  const { user, signOut } = useOutletContext<PortalContext>();
  const entry = findOmoship(slug);
  const lang = useLang();
  const copy = useCopy(shellCopy);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [detail, setDetail] = useState("");
  const isPreviewer = user.role !== "student";

  useEffect(() => {
    if (!entry) return;
    let current = true;
    setStatus("loading");
    if (isPreviewer) {
      startPreview(user.id, entry.course.slug);
      setStatus("ready");
      return () => {
        clearProgress();
      };
    }
    loadProgress(user.id, entry.course.slug)
      .then(() => {
        if (current) setStatus("ready");
      })
      .catch((error: Error) => {
        if (!current) return;
        setDetail(error.message);
        setStatus("error");
      });
    return () => {
      current = false;
      clearProgress();
    };
  }, [entry, user.id, isPreviewer]);

  useEffect(() => {
    if (entry) document.title = `${localizeOmoship(entry.course, lang).title} — OMO`;
  }, [entry, lang]);

  if (!entry) return <Navigate to="/portal" replace />;

  return (
    <RouteTransitionProvider>
      <div className="course" aria-busy={status === "loading" || undefined}>
        <PortalBar user={user} onSignOut={signOut} />
        <a className="skip-link" href="#main">
          {copy.skip}
        </a>
        {isPreviewer && (
          <p className="course-preview-note" role="status">
            {copy.preview}
          </p>
        )}
        <main className="shell-main" id="main">
          {status === "ready" && (
            <Suspense fallback={null}>
              <entry.Routes />
            </Suspense>
          )}
          {status === "error" && (
            <section className="course-error" role="alert">
              <h1>{copy.errorTitle}</h1>
              <p>{copy.errorLead}</p>
              <p className="course-error-detail">{detail}</p>
              <Link to="/portal">{copy.portalLink}</Link>
            </section>
          )}
        </main>
      </div>
    </RouteTransitionProvider>
  );
}
