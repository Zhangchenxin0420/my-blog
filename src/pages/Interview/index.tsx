import React from 'react';
import ReactMarkdown from 'react-markdown';
import MarkNav from 'markdown-navbar';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import 'github-markdown-css';
import './index.css'
const Interview = () => {
  const [mdContent, setMdContent] = React.useState('')
  React.useEffect(() => {
      fetch("/src/assets/docs/before-interview/process.md")
          .then(res => res.text() )
          .then(text => {
            if (typeof text === 'string') {
              setMdContent(text);
            }
          });
  }, []);
  const textChange = (path:string) => {
    fetch("/src/assets/docs/" + path)
          .then(res => res.text() )
          .then(text => {
            if (typeof text === 'string') {
              setMdContent(text);
            }
          });
  }
  const catalogueArr = [
    {
      label: '面试准备',
      path: '/before-interview',
      children: [
        {label: '了解面试流程', path: '/process.md'},
        {label: '分析JD招聘要求', path: '/jd.md'},
        {label: '正确写简历', path: '/write-resume.md'},
        {label: '如何投递简历', path: '/post-resume.md'},
      ]
    },
    {
      label: '笔试',
      path: '/written-exam',
      children: [
        {label: '数据结构和算法', path: '/algorithm.md'},
        {label: 'JS手写代码', path: '/JS-writing.md'},
        {label: 'JS读代码', path: '/JS-reading.md'},
      ]
    }
  ]
  
    return(
      <div className='revealFx flex justify-center overflow-y-scroll'>
        <div className="w-[300px] pa-[20px] h-full overflow-y-scroll">
          {
            catalogueArr.map(item =>
              <div>
                <div className='font-bold'>{item.label}</div>
                <ul>
                  {
                    item.children.map(list => 
                      <li onClick={() =>textChange(item.path + list.path)} className='cursor-pointer'>{list.label}</li>
                    )
                  }
                </ul>
              </div>
            )
          }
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