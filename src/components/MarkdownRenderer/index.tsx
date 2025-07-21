import React from 'react';
import './index.css'
import { useState, useEffect } from 'react';
import MarkdownIt from "markdown-it"
import markdownItContainer from "markdown-it-container";
import markdownItAnchor from "markdown-it-anchor";
import hljs from "highlight.js/lib/core";
import "highlight.js/styles/github-dark.css";
import javascript from 'highlight.js/lib/languages/javascript';
hljs.registerLanguage('js', javascript);
interface Props {
  content: string;
}
const MarkdownRenderer: React.FC<Props> = ({ content }) => {
  const [htmlContent, setHtmlContent] = useState('');
  const [toc, setToc] = useState([]);
  const createContainer = (klass, defaultTitle) => {
        return [markdownItContainer, klass, {
            validate: (params: string) => {
                return params.trim().match(/^(\w+)(?:\s+(.*))?$/);
            },
            render: (tokens, idx) => {
                const token = tokens[idx];
                const match = token.info.trim().match(/^(\w+)(?:\s+(.*))?$/);
                // 提取标识和标题
                const identifier = match ? match[1] : 'custom';
                const customTitle = match?.[2] || '';
                if (token.nesting === 1) {
                    const defaultTitle = customTitle || `${identifier.toUpperCase()}`;
                    return `
                        <div class="${identifier} custom-block">
                        <p class="custom-block-title">${defaultTitle}</p>
                    `;
                } else {
                    return '</div>\n';
                }
            }
        }]
  }
  const md = new MarkdownIt({
    html: true,
    linkify: true,
    typographer: true,
    highlight: function (str, lang) {
        // 当前时间加随机数生成唯一的id标识
        const codeIndex =
          parseInt(Date.now().toString()) + Math.floor(Math.random() * 10000000);
        // 复制功能主要使用的是 clipboard.js
        let html = `<button class="copy-btn" type="button" data-clipboard-action="copy" data-clipboard-target="#copy${codeIndex}">复制</button>`;
        const linesLength = str.split(/\n/).length - 1;
        // 生成行号
        let linesNum = '<span aria-hidden="true" class="line-numbers-rows">';
        for (let index = 0; index < linesLength; index++) {
          linesNum = linesNum + "<span></span>";
        }
        linesNum += "</span>";
        if (lang && hljs.getLanguage(lang)) {
          try {
            // highlight.js 高亮代码
            const preCode = hljs.highlight(lang, str, true).value;
            html = html + preCode;
            if (linesLength) {
              html += '<b class="lang">' + lang + "</b>";
            }
            // 将代码包裹在 textarea 中，由于防止textarea渲染出现问题，这里将 "<" 用 "&lt;" 代替，不影响复制功能
            return `<pre class="hljs"><code>${html}</code>${linesNum}</pre><textarea style="position: absolute;top: -9999px;left: -9999px;z-index: -9999;" id="copy${codeIndex}">${str.replace(
              /<\/textarea>/g,
              "&lt;/textarea>"
            )}</textarea>`;
          } catch (error) {
            console.log(error);
          }
        }
        const preCode = md.utils.escapeHtml(str);
        html = html + preCode;
        return `<pre class="hljs"><code>${html}</code>${linesNum}</pre><textarea style="position: absolute;top: -9999px;left: -9999px;z-index: -9999;" id="copy${codeIndex}">${str.replace(
          /<\/textarea>/g,
          "&lt;/textarea>"
        )}</textarea>`;
      },
  });
    md.use(markdownItContainer, 'details', {
            validate: (params) => params.trim().startsWith('details'),
            render: (tokens, idx) => {
            const token = tokens[idx];
            const titleMatch = token.info.match(/^details\s+(.*)$/);
            const title = titleMatch?.[1] || '详细信息';
            return token.nesting === 1 
                ? `<details class="custom-block"><summary>${title}</summary>\n` 
                : '</details>\n';
            },
        })
        .use(...createContainer('tip', 'TIP'))
        .use(...createContainer('warning', 'WARNING'))
        .use(...createContainer('danger', 'WARNING'))
        .use(...createContainer('info', 'INFO'))
        .use(markdownItAnchor,{
            level: [2], // 为 h1-h3 生成锚点
            slugify: (s) => s.toLowerCase().replace(/[^\w\u4e00-\u9fa5]+/gu, '-'), // 中文兼容处理
            permalink: markdownItAnchor.permalink.linkInsideHeader({
                symbol: '#',
                placement: 'before'
            })
    });
  const generateToc = (html: string) => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    const headings = doc.querySelectorAll('h2');
    const tocItems = Array.from(headings).map((heading) => ({
      id: heading.id,
      text: heading.textContent,
      level: parseInt(heading.tagName.substring(1)), // 提取标题级别
    }));
    setToc(tocItems);
  };
  useEffect(() => {
    const renderedHtml = md.render(content);
    setHtmlContent(renderedHtml);
    generateToc(renderedHtml);
  }, [content]);
  // 平滑滚动函数
  const smoothScroll = (id:string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };
  // 渲染目录组件
  const renderToc = () => (
    <nav className="toc">
      <h2>目录</h2>
      <ul>
        {toc.map((item) => (
          <li
            key={item.id}
            style={{ marginLeft: `${(item.level - 1) * 20}px` }}
            className={`toc-level-${item.level}`}
          >
            <a
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                smoothScroll(item.id);
              }}
            >
              {item.text.replace('#', '')}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
  return (
    <div className="markdown-container flex relative">
        <article className='w-[100vw] max-w-[800px] p-7 mdContent' dangerouslySetInnerHTML={{ __html: htmlContent }} />
        <aside className='w-[250px] px-[20px] h-[calc(100vh_-_var(--nav-height))] overflow-y-scroll sticky top-[100px] tocAside'>
            {toc.length > 0 && renderToc()}
        </aside>
        <div className='tocAsideOpenMenu fixed hidden right-3.5 top-[70vh] rounded-[50%] p-3 bg-[var(--light-main-color)] flex justify-center items-center'>
          <div className="i-carbon-menu text-2xl"></div>
        </div>
    </div>
  );
};

export default MarkdownRenderer;