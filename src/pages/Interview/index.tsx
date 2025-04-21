import React from 'react';
import ReactMarkdown from 'react-markdown';
import MarkNav from 'markdown-navbar';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';  // 解析标签，支持html语法
import 'github-markdown-css';
import './index.css'
const Interview = () => {
  const [mdContent, setMdContent] = React.useState('11111111')
  React.useEffect(() => {
      fetch("/src/assets/docs/first-exam/JS.md") //已把文档放在项目的pubilc目录中
          .then(res => res.text() )
          .then(text => {
            if (typeof text === 'string') {
              setMdContent(text);
            }
          });
  }, []);
    return(
      <div className='revealFx flex justify-center h-[calc(100vh_-_var(--nav-height))] overflow-y-scroll'>
        <div className="w-[200px] pa-[20px] h-full overflow-y-scroll">
          <MarkNav
            className="article whitespace-nowrap"
            source={mdContent}
            headingTopOffset={40} //离顶部的距离
            ordered={false}   //是否显示标题题号1,2等
          />
        </div>
        <div className='flex'>
          <div className="w-[800px] pa-[40px]">
            <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>{mdContent}</ReactMarkdown>
          </div>
          <div className="w-[200px] px-[20px] h-full overflow-y-scroll top-0">
            <MarkNav
              className="article whitespace-nowrap"
              source={mdContent}
              headingTopOffset={40} //离顶部的距离
              ordered={false}   //是否显示标题题号1,2等
            />
          </div>
        </div>
      </div>
    )
  }
  export default Interview