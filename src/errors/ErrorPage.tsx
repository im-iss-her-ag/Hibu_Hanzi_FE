import { useEffect, type ReactNode } from 'react'
import type { Lesson } from './lessons'
import './errors.css'

/** Chinese characters inside Vietnamese text get the Han face and the right language for screen readers. */
export function HanText({ children }: { children: string }) {
  return (
    <>
      {children.split(/(\p{Script=Han}+)/u).map((s, i) => (i % 2 ? <span key={i} className="er-han" lang="zh">{s}</span> : s))}
    </>
  )
}

export function Brand() {
  return (
    <a className="er-brand" href="/">
      <span className="er-logo" lang="zh" aria-hidden="true">漢</span>
      <span>Hibu Hanzi</span>
    </a>
  )
}

/** The page still teaches something: the character it is built on, with its real mnemonic. */
export function LessonNote({ lesson }: { lesson: Lesson }) {
  return (
    <aside className="er-lesson" aria-label={`Chữ của trang này: ${lesson.hanzi}`}>
      <p className="er-lesson-head">
        <span className="er-lesson-hv">{lesson.hanViet}</span>
        <span className="er-lesson-py" lang="zh-Latn">{lesson.pinyin}</span>
        <span className="er-lesson-mean">{lesson.meaning}</span>
      </p>
      <p className="er-lesson-story"><HanText>{lesson.mnemonic}</HanText></p>
      <a className="er-link" href={`/?m=classic&c=${encodeURIComponent(lesson.hanzi)}&level=${lesson.level}`}>
        <HanText>{`Mở chữ ${lesson.hanzi}`}</HanText>
      </a>
    </aside>
  )
}

export function usePageMeta(title: string, noindex = false) {
  useEffect(() => {
    const before = document.title
    document.title = `${title} · Hibu Hanzi`
    let meta: HTMLMetaElement | null = null
    if (noindex) {
      meta = document.createElement('meta')
      meta.name = 'robots'
      meta.content = 'noindex'
      document.head.append(meta)
    }
    return () => {
      document.title = before
      meta?.remove()
    }
  }, [title, noindex])
}

export interface ErrorPageProps {
  kind: string
  title: string
  children: ReactNode
  stage: ReactNode
  actions: ReactNode
  lesson: Lesson
  /** Small print, e.g. the status code support people ask for. */
  code?: string
}

export function ErrorPage({ kind, title, children, stage, actions, lesson, code }: ErrorPageProps) {
  usePageMeta(title)
  return (
    <div className={`er er-${kind}`}>
      <header className="er-top"><Brand /></header>
      <main className="er-main">
        <div className="er-stage">{stage}</div>
        <div className="er-text">
          <h1>{title}</h1>
          <div className="er-body" role="status">{children}</div>
          <div className="er-actions">{actions}</div>
          <LessonNote lesson={lesson} />
        </div>
      </main>
      {code && <footer className="er-code">{code}</footer>}
    </div>
  )
}
