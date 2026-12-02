"use client";

import { useState } from "react";

type Novel = {
  title: string;
  author: string;
  category: string;
  description: string;
  content: string;
};

const rainChapters = [
  { title: "雨落下的那一天", body: "雨是在放學後開始下的。\n\n我站在騎樓下，看著街上的人一個接一個撐起傘。明明只是再普通不過的一場雨，卻讓我想起很久以前的某個下午。\n\n那時候，我還相信只要等一等，所有事情都會好起來。" },
  { title: "沒有寄出的信", body: "抽屜最深處，放著一封沒有寄出的信。\n\n信封上沒有地址，只有一個被反覆寫過又擦掉的名字。" },
  { title: "我們曾經見過嗎？", body: "「我們是不是在哪裡見過？」\n\n他這麼問的時候，我忽然不知道該怎麼回答。" },
  { title: "尚未完結", body: "雨還沒有完全停下來。\n\n但這一次，我決定先往前走。" }
];

export default function NovelDetail({ story, onBack, onInteraction }: {
  story: Novel;
  onBack: () => void;
  onInteraction: (action: string) => void;
}) {
  const [chapterIndex, setChapterIndex] = useState<number | null>(null);
  const chapters = story.title === "雨停之前"
    ? rainChapters
    : [{ title: "第一章　故事的開始", body: story.content || "作者尚未填寫正文。" }];

  if (chapterIndex !== null) {
    const chapter = chapters[chapterIndex];
    return <section className="reading-page">
      <button className="back-link" onClick={() => setChapterIndex(null)}>← 返回作品介紹</button>
      <div className="reading-heading">
        <p className="eyebrow">{story.title}　/　{story.author}</p>
        <h1>{chapter.title}</h1>
        <span>作者：{story.author}</span>
      </div>
      <article className="reading-content">{chapter.body}</article>
      <div className="reading-footer">
        <button className="secondary" onClick={() => setChapterIndex(Math.max(0, chapterIndex - 1))} disabled={chapterIndex === 0}>上一章</button>
        <span>{chapterIndex + 1} / {chapters.length}</span>
        <button className="primary" onClick={() => setChapterIndex(Math.min(chapters.length - 1, chapterIndex + 1))} disabled={chapterIndex === chapters.length - 1}>下一章</button>
      </div>
    </section>;
  }

  return <section className="novel-detail">
    <button className="back-link" onClick={onBack}>← 返回書架</button>
    <div className="novel-detail-grid">
      <div className="novel-cover-large"><span>鳩巢作品</span><b>{story.title}</b><small>{story.author}</small></div>
      <div className="novel-main-info">
        <p className="eyebrow">NOVEL　·　小說作品</p>
        <span className="category-label">{story.category}</span>
        <h1>{story.title}</h1>
        <p className="novel-tagline">{story.description || "作者尚未填寫作品簡介。"}</p>
        <p className="novel-author">作者　·　{story.author} <span>原創作品</span></p>
        <div className="novel-actions">
          <button className="primary" onClick={() => setChapterIndex(0)}>開始閱讀　→</button>
          <button className="secondary" onClick={() => onInteraction("收藏")}>＋ 收藏作品</button>
        </div>
        <div className="novel-description">
          <h2>作品介紹</h2>
          <p>{story.description || "作者尚未填寫作品介紹。"}</p>
          <p>類型：{story.category}</p>
        </div>
      </div>
      <aside className="chapter-panel">
        <div className="chapter-panel-heading"><h2>章節目錄</h2><span>連載中</span></div>
        {chapters.map((chapter, index) => <button className={index === 0 ? "chapter-row chapter-current" : "chapter-row"} key={chapter.title} onClick={() => setChapterIndex(index)}>
          <span className="chapter-number">第{["一","二","三","四"][index] || index + 1}章</span>
          <span className="chapter-name">{chapter.title}</span>
          <span className="chapter-arrow">›</span>
        </button>)}
      </aside>
    </div>
    <div className="novel-reader-interaction">
      <div><b>讀者互動</b><small>登入後即可使用互動功能</small></div>
      <button onClick={() => onInteraction("喜歡")}>♡　喜歡</button>
      <button onClick={() => onInteraction("收藏")}>☆　收藏</button>
      <button onClick={() => onInteraction("留言")}>留言</button>
    </div>
  </section>;
}
