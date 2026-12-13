import "./home.css";
import { MobileActionBar } from "@/components/MobileActionBar";
import { PerspectiveCrawl } from "@/components/PerspectiveCrawl";
import { WorksCarousel } from "@/components/WorksCarousel";
import { NOW_DOING, NOW_READING, NOW_UPDATED, NOW_WATCHING } from "@/data/now";
import { DOUYIN, PLATFORMS, pageMeta } from "@/lib/site";
import { cardData, videoWorks } from "@/lib/works";

export const metadata = pageMeta({
  title: "抽纸盒｜用 AI 做视频的编导",
  description: "抽纸盒（陈志鸿），用 AI 做视频的编导。记录最近在做的项目、在看的文章、关注的方向，以及 AI 视频作品与制作笔记。",
  ogDescription: "AI 视频作品、制作笔记，以及最近在做的事、在看的文章和关注的方向。",
  path: "/",
});

export default function Home() {
  const latest = videoWorks.slice(0, 8).map(cardData);

  return (
    <>
      <section className="hero hero-home">
        <div className="spread">
          <div className="hero-copy" data-reveal>
            <p className="kicker">用 AI 做视频的编导 · 近况更新至 {NOW_UPDATED}</p>
            <h1 className="display">抽纸盒</h1>
            <p className="lead">我叫陈志鸿，数字媒体艺术本科。做过影视后期、品牌拍剪和电商信息流素材编导，现在一边在车企做 AI 短视频与多智能体内容流水线，一边用代码和生成模型做短片与互动网页实验。</p>
            <div className="role-strip" aria-label="做过的事">
              <span>影视后期</span>
              <span>品牌拍剪</span>
              <span>信息流素材编导</span>
              <span>AI 视频与工作流</span>
            </div>
            <div className="actions" aria-label="关注抽纸盒">
              {PLATFORMS.map((p, i) => (
                <a key={p.name} className={i === 0 ? "btn primary" : "btn"} href={p.url} rel="noopener">{i === 0 ? `关注${p.name}` : p.name}</a>
              ))}
              <a className="btn" href="#now">看最近动态</a>
            </div>
            <p className="platform-ids">抖音号 MG2617 / 小红书 抽纸盒 / X @zzchen275198 · <a className="inline-link" href="/about/">完整经历</a></p>
          </div>
          <figure className="image-panel" data-reveal>
            <picture>
              <source srcSet="/assets/materials/profile-portrait.avif" type="image/avif" />
              <source srcSet="/assets/materials/profile-portrait.webp" type="image/webp" />
              <img src="/assets/materials/profile-portrait.jpg" alt="陈志鸿的个人照片" width="720" height="960" decoding="async" fetchPriority="high" />
            </picture>
            <figcaption>陈志鸿，也叫抽纸盒。</figcaption>
          </figure>
        </div>
      </section>

      <section className="section" id="now" tabIndex={-1} aria-labelledby="now-title">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <p className="kicker">近况 · {NOW_UPDATED}</p>
            <h2 className="section-title" id="now-title">最近在做、在看、在关注</h2>
            <p className="lead">距离上次更新网站过去了两个多月，这是我最近这段时间真实在推进的事、读过觉得有启发的文章，以及持续在琢磨的问题。</p>
          </div>

          <div className="now-group" id="now-doing" data-reveal>
            <div className="now-group-head">
              <h3>最近在做</h3>
              <span>工作与个人实验 · {NOW_DOING.length} 项</span>
            </div>
            <ol className="now-doing-grid">
              {NOW_DOING.map((item) => (
                <li key={item.title}>
                  <div className="now-meta">
                    <span>{item.tag}</span>
                    <time>{item.period}</time>
                  </div>
                  <h4>{item.title}</h4>
                  <p>{item.summary}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="now-group" id="now-reading" data-reveal>
            <div className="now-group-head">
              <h3>最近在看</h3>
              <span>文章、教程与讨论 · {NOW_READING.length} 篇</span>
            </div>
            <ul className="read-list">
              {NOW_READING.map((item) => (
                <li key={item.url}>
                  <a href={item.url} target="_blank" rel="noopener noreferrer">
                    <span className="read-label">
                      {item.category}
                      <small>{item.source} · {item.date}</small>
                    </span>
                    <strong>{item.title}</strong>
                    <p>{item.note}</p>
                    <span className="read-arrow" aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="now-group" id="now-watching" data-reveal>
            <div className="now-group-head">
              <h3>最近在关注</h3>
              <span>持续跟踪的 {NOW_WATCHING.length} 个方向</span>
            </div>
            <ol className="watch-list">
              {NOW_WATCHING.map((item) => (
                <li key={item.num}>
                  <span className="watch-num">{item.num}</span>
                  <h4>{item.title}</h4>
                  <p>{item.summary}</p>
                </li>
              ))}
            </ol>
          </div>

          <p className="process-cta">
            <span>想看更完整的经历、项目清单和开源工具。</span>
            <span className="closing-actions">
              <a className="inline-link" href="/about/#experience">看最新工作经历</a>
              <a className="inline-link" href="/about/#projects">看全部项目</a>
            </span>
          </p>
        </div>
      </section>

      <section className="section" id="latest" aria-labelledby="latest-title">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <h2 className="section-title" id="latest-title">最新作品</h2>
            <p className="lead">左右滑动换一件，点中间那张看完整视频，点标题看制作笔记。</p>
          </div>
          {latest.length ? <WorksCarousel works={latest} /> : <p className="fine-print">作品整理中。</p>}
          <p className="process-cta">
            <span>全部 AI 视频作品，以及电商素材案例。</span>
            <span className="closing-actions">
              <a className="inline-link" href="/works/">看全部作品</a>
              <a className="inline-link" href="/works/#cases">看电商案例</a>
            </span>
          </p>
        </div>
      </section>

      <section className="crawl-section" id="contact" tabIndex={-1} aria-labelledby="contact-title">
        <PerspectiveCrawl
          actions={
            <>
              <a className="btn primary" href="/contact/">写邮件</a>
              <a className="btn" href={DOUYIN} rel="noopener">关注抖音</a>
            </>
          }
        >
          <h2 id="contact-title">合作、授权，或只是聊聊。</h2>
          <p>商务合作、作品授权，或者想交流 AI 视频、多智能体工作流与代码动画的做法，发邮件最快。</p>
          <p>合作请写明品牌或产品、想要的内容形式和时间；授权请附上作品链接和使用范围。</p>
          <p>抖音号 MG2617 / 小红书 抽纸盒 / X @zzchen275198</p>
        </PerspectiveCrawl>
      </section>
      <MobileActionBar />
    </>
  );
}
