import { NOW_READING, NOW_UPDATED, NOW_WATCHING } from "@/data/now";
import { pageMeta } from "@/lib/site";
import { PrintButton } from "@/components/Interactions";
import { MobileActionBar } from "@/components/MobileActionBar";

export const metadata = pageMeta({
  title: "关于抽纸盒｜陈志鸿的经历与近况",
  description: "抽纸盒（陈志鸿）：用 AI 做视频的编导。包含最新工作经历、近期项目实验、在看的文章与关注方向。",
  path: "/about/",
  ogDescription: "用 AI 做视频的编导，最新工作经历、项目实验、阅读清单与关注方向。",
});

export default function Page() {
  return (
    <>
      <section className="hero">
        <div className="spread">
          <div className="hero-copy" data-reveal>
            <p className="kicker">关于 · 更新至 {NOW_UPDATED}</p>
            <h1 className="page-title"><span className="nobr">抽纸盒，</span><span className="nobr">本名陈志鸿。</span></h1>
            <p className="lead">数字媒体艺术本科。做过影视后期、品牌拍剪和电商信息流素材编导，现在一边在车企做 AI 短视频与多智能体内容流水线，一边用代码和生成模型做短片与互动网页实验。编导经验让我在按下生成之前先把镜头顺序、台词和节奏想清楚。</p>
            <div className="actions" aria-label="关于页行动">
              <a className="btn primary" href="https://www.douyin.com/user/MS4wLjABAAAAgzfVM9AGNSNbj_sEUfEDqoAVv53iQ90McrxvDUUGi2w" rel="noopener">关注抖音</a>
              <a className="btn" href="#experience">看完整经历</a>
              <a className="btn" href="#reading">看最近在读</a>
            </div>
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

      <section className="section" id="experience" tabIndex={-1} aria-labelledby="experience-title">
        <div className="wrap experience-grid">
          <div className="section-head" data-reveal>
            <h2 className="section-title" id="experience-title">经历与教育</h2>
            <p className="lead">从影像后期、品牌拍剪、电商信息流素材，到汽车品牌 AI 短视频与多智能体工作流。</p>
            <div className="actions" aria-label="经历操作">
              <PrintButton />
            </div>
          </div>
          <div className="timeline" aria-label="经历与教育">
            <article className="timeline-item" data-reveal>
              <time dateTime="2026-11">2026.11-至今</time>
              <div>
                <h3>东风日产数据有限公司：AI 短视频内容与自动化工作流</h3>
                <p>负责新车传播期间的发布会切片、短视频矩阵与互动内容制作，围绕不同账号人设和形式搭建多智能体内容生产流水线。</p>
                <p>把脚本文案、配音对齐、镜头编排、自动化包装与「剪辑不自审」的独立多模态审片拆开协作，结合本地离线语音转写（Cohere ASR）与校验脚本守住批量成片稳定性。</p>
              </div>
            </article>
            <article className="timeline-item" data-reveal>
              <time dateTime="2026-08">2026.08-2026.11</time>
              <div>
                <h3>点投：千川 AI 素材编导</h3>
                <p>负责喜贝博士青少年洗发水的巨量千川信息流素材。从纯 AI 整片复刻迭代到「AI 强钩子开头 + 实拍素材中段」的模块化混剪流水线。</p>
                <p>串联对标拆解、脚本裂变、人物四视图与产品资产沉淀、TTS 配音、ASR 字幕对齐与 FFmpeg 批量成片，并按千川消耗、点击率与 3 秒率持续复盘迭代。</p>
              </div>
            </article>
            <article className="timeline-item" data-reveal>
              <time dateTime="2026-03">2026.03-2026.06</time>
              <div>
                <h3>巨蛋传媒：摄影师（短视频运营职责）</h3>
                <p>协同账号内容分配，执行拍摄、剪辑、发布与复盘；用飞书多维表格管理拍摄排期、内容库与素材流转。</p>
                <p>用 AI 工具辅助拆解参考视频，根据点击率及 3 秒、5 秒完播数据定位问题，针对开头冲突与信息节奏做下一轮分镜迭代。</p>
              </div>
            </article>
            <article className="timeline-item" data-reveal>
              <time dateTime="2025-11">2025.11-2026.02</time>
              <div><h3>青叶网络科技有限公司：剪辑 / 信息流素材执行</h3><p>参与 NV 固色 0-1 起号项目，围绕卖点、用户痛点和竞品素材制定内容方向。搭建内容库、素材库及审片流程，沉淀分镜脚本框架与投放复盘记录。</p></div>
            </article>
            <article className="timeline-item" data-reveal>
              <time dateTime="2024-12">2024.12-2025.10</time>
              <div><h3>KNKW 品牌：短视频剪辑与拍摄</h3><p>参与账号精剪与信息流视频制作，涵盖穿搭展示、微剧情与口播。用 Sony FX3 拍摄室内外内容，拆解对标素材的开头与卖点逻辑，制作二创及多版本素材。</p></div>
            </article>
            <article className="timeline-item" data-reveal>
              <time dateTime="2024-06">2024.06-2024.12</time>
              <div><h3>广西师范大学出版社：影视编辑</h3><p>拍摄宣传片和网课等长视频内容，完成剪辑、调色与包装，积累从现场拍摄到成片交付的制作经验。</p></div>
            </article>
            <article className="timeline-item" data-reveal>
              <time dateTime="2023-09">2023.09-2023.12</time>
              <div><h3>湖南卫视后期包装工作室：后期助理（实习）</h3><p>参与节目拍摄与纪录片先导宣传片制作，承担素材整理、粗剪与现场协同，打下影像后期与团队协作的基础。</p></div>
            </article>
            <article className="timeline-item" data-reveal>
              <time dateTime="2020-09">2020.09-2024.06</time>
              <div><h3>汉江师范学院：数字媒体艺术本科</h3><p>系统学习视听语言、数字影像与视觉传达，为后续的素材编导、分镜设计与视听把控打下专业基础。</p></div>
            </article>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="ability-title">
        <div className="wrap resume-grid">
          <div className="resume-hero-copy" data-reveal>
            <h2 className="section-title" id="ability-title">能力</h2>
            <div className="role-strip" aria-label="做过的岗位方向">
              <span>信息流素材编导</span>
              <span>广告素材策划</span>
              <span>千川素材编导</span>
              <span>AI 内容工作流</span>
            </div>
            <div className="capability-list">
              <div>
                <h3>AI 拆解与上游分镜</h3>
                <p>参考视频对标拆解、痛点挖掘、多视角脚本、景别阶梯与生成前排雷审镜。</p>
              </div>
              <div>
                <h3>多智能体生产与质检</h3>
                <p>用脚本串联写稿、TTS 配音、本地离线 ASR 字幕对齐、FFmpeg 混剪与独立多模态审片。</p>
              </div>
              <div>
                <h3>拍剪落地与数据迭代</h3>
                <p>现场拍摄调度、节奏剪辑、完播率与点击率复盘，以及代码动画与互动网页原型。</p>
              </div>
            </div>
            <div className="tag-row" aria-label="能力关键词">
              <span className="tag">AI 对标拆解</span><span className="tag">上游审镜</span><span className="tag">多智能体工作流</span><span className="tag">脚本分镜</span><span className="tag">拍剪落地</span><span className="tag">数据复盘</span><span className="tag">FFmpeg / Cohere ASR</span><span className="tag">Swift / Metal 动画</span><span className="tag">飞书多维表格</span><span className="tag">Sony FX3</span>
            </div>
          </div>
          <div className="resume-note" role="note" data-reveal>
            <strong>详细材料</strong>
            <p>欢迎沟通成片、分镜脚本与复盘记录；具体材料按授权范围提供，内部数据与未脱敏素材不公开。</p>
          </div>
        </div>
      </section>

      <section className="section" id="projects" tabIndex={-1} aria-labelledby="projects-title">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <h2 className="section-title" id="projects-title">项目与近期实验</h2>
            <p className="lead">这些项目与实验我都是和 Claude、Codex、Antigravity 协作完成的。</p>
          </div>
          <ol className="focus-list project-list" data-reveal>
            <li>
              <h3>纯代码动画与音乐实验</h3>
              <div className="project-body">
                <p>2026 年 11–12 月的个人实验，验证不用现成 3D 模型和视频素材也能用代码讲好故事：《灵渠》历史科普短片（Python + Swift/CoreGraphics/CoreText + FFmpeg + 程序化配乐与 Breeze TTS 2 旁白，先核对古籍与工程资料再画分水剖面）；《PELAGO — OFF SHIFT》用 Swift + Metal 着色器离屏渲染 20 秒机械羽翼短片（4× MSAA、体积云与合成音轨）；还用 Python + MIDI + Reaper 合成了一版《茉莉花》摇滚编曲。</p>
                <div className="tag-row" aria-label="项目信息"><span className="tag">个人项目</span><span className="tag">Swift / Metal</span><span className="tag">Python</span><span className="tag">FFmpeg</span></div>
              </div>
            </li>
            <li>
              <h3>互动叙事网页与 2.5D 视差</h3>
              <div className="project-body">
                <p>2026 年 12 月做了《漓碗 LI BOWL · 桂林卤菜粉》互动叙事站：锁定棚拍机位生成 6 幕连续分镜，抽成 WebP 序列绑在全屏 Canvas 上随滚轮正反播放；同时在试跑 4K 多图层 2.5D 视差叙事网站（Nano Banana Parallax），探索把分镜调度直接搬进网页交互。</p>
                <div className="tag-row" aria-label="项目信息"><span className="tag">个人项目</span><span className="tag">Canvas 序列帧</span><span className="tag">2.5D 视差</span><span className="tag">React</span></div>
              </div>
            </li>
            <li>
              <h3>汽车品牌短视频多智能体流水线</h3>
              <div className="project-body">
                <p>2026 年 11 月起在东风日产数据有限公司搭建的新车传播内容工作流。围绕发布会切片、人设与矩阵二创，把脚本、豆包配音、本地离线 Cohere ASR 字幕对齐、包装模板与独立多模态审片拆成多 Agent 流水线，用代码校验规则拦下返工隐患。</p>
                <div className="tag-row" aria-label="项目信息"><span className="tag">公司项目</span><span className="tag">Claude</span><span className="tag">Codex</span><span className="tag">Antigravity</span></div>
              </div>
            </li>
            <li>
              <h3>喜贝博士 AI 视频素材</h3>
              <div className="project-body">
                <p>2026 年 8 月至 11 月，给青少年洗发水做 AI 信息流素材。前期拆抖音参考视频并用人物四视图锁角色交给即创、Google Flow 生成（截至 9 月底归档 97 个复刻素材包、133 个人物身份）；10 月后演进为「AI 强钩子开头 + 实拍中段」的模块化混剪管线。</p>
                <div className="tag-row" aria-label="项目信息"><span className="tag">公司项目</span><span className="tag">Codex</span><span className="tag">Antigravity</span><span className="tag">Claude</span></div>
                <a className="inline-link" href="/works/">看已公开的成片</a>
              </div>
            </li>
            <li>
              <h3>自己写的 AI 视频与导演 Skill</h3>
              <div className="project-body">
                <p>把反复做的步骤写成 Agent Skill，收进本地共用中央库供 Codex、Antigravity 与 Claude Code 共用。近期新增上游导演与审镜层 Skill <code>video-shot-director</code>（在提交提示词前锁定时间推进语法、空间基准、景别阶梯并做「唱反调」排雷）；既有 Skill 覆盖抖音复刻、四视图定妆板、资产驱动提示词、即创/Google Flow 提交、电商视频两段式拆解与个人脚本文风。</p>
                <div className="tag-row" aria-label="项目信息"><span className="tag">个人项目</span><span className="tag">Codex</span><span className="tag">Antigravity</span><span className="tag">Ego 浏览器</span></div>
              </div>
            </li>
            <li>
              <h3>开源小工具</h3>
              <div className="project-body">
                <div className="project-repo">
                  <a className="inline-link" href="https://github.com/zzc01478-cmyk/douyin-video-analysis" rel="noopener">douyin-video-analysis</a>
                  <p>分析抖音链接和本地短视频的 Skill。模型其实没看到视频时，判为失败并换路，不假装成功。</p>
                </div>
                <div className="project-repo">
                  <a className="inline-link" href="https://github.com/zzc01478-cmyk/boss-application-transaction-skill" rel="noopener">boss-application-transaction-skill</a>
                  <p>在 BOSS 直聘一次投一个岗位，聊天记录里看到“已送达”才算投出，并同步到飞书表格。</p>
                </div>
                <div className="project-repo">
                  <a className="inline-link" href="https://github.com/zzc01478-cmyk/mouse-debounce-powershell" rel="noopener">mouse-debounce-powershell</a>
                  <p>Windows 上过滤鼠标误双击的 PowerShell 脚本，不联网，也不记录操作。</p>
                </div>
              </div>
            </li>
            <li>
              <h3>这个网站</h3>
              <div className="project-body">
                <p>2026 年 7 月开始做，从求职页改成现在的内容与近况档案，作品页由脚本从制作笔记生成。2026 年 12 月做了全面提速：去掉重型动画与轮播库、内联精简样式、改用 AVIF/WebP 与预渲染导航，保持 Kami 纸面质感的同时把加载负担压到最低。页脚工具箱仍为登录保护的内部入口。</p>
                <div className="tag-row" aria-label="项目信息"><span className="tag">个人项目</span><span className="tag">Next.js</span><span className="tag">Codex</span><span className="tag">Antigravity</span><span className="tag">Claude</span></div>
                <a className="inline-link" href="https://github.com/zzc01478-cmyk/zzc01478-cmyk.github.io" rel="noopener">看源码</a>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="section" id="reading" tabIndex={-1} aria-labelledby="reading-title">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <h2 className="section-title" id="reading-title">最近在看</h2>
            <p className="lead">最近读过、收藏并直接影响我动手实验的文章、帖子与方法笔记。</p>
          </div>
          <ul className="read-list" data-reveal>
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
      </section>

      <section className="section" id="focus" tabIndex={-1} aria-labelledby="focus-title">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <h2 className="section-title" id="focus-title">最近在关注这些事。</h2>
          </div>
          <ol className="focus-list" data-reveal>
            {NOW_WATCHING.map((item) => (
              <li key={item.num}>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap page-next-step" data-reveal>
          <div><h2>合作、授权或交流，发邮件最快。</h2><p>写清楚想合作的内容或想聊的问题，我会尽快回复。</p></div>
          <a className="btn primary" href="/contact/">写邮件</a>
        </div>
      </section>
      <MobileActionBar />
    </>
  );
}
