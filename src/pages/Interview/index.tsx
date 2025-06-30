import React from 'react';
import './index.css'
import MarkdownRenderer from '../../components/MarkdownRenderer';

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
      <div className='revealFx flex justify-center pt-[var(--nav-height)]'>
          <div className="w-[250px] px-[20px] h-[calc(100vh_-_var(--nav-height))] overflow-y-scroll sticky top-[100px] docAside">
            {
              catalogueArr.map((item, idx) =>
                <div key={`interview-${idx}`}>
                  <div className='font-bold mb-2'>{item.label}</div>
                  <ul>
                    {
                      item.children.map((list, idxx) => 
                        <li key={`interview-list-${idxx}`} onClick={() =>textChange(item.path + list.path)} className='cursor-pointer pl-5 mb-2'>{list.label}</li>
                      )
                    }
                  </ul>
                </div>
              )
            }
          </div>
          <div className="markdown-body">
            <MarkdownRenderer content={mdContent} />
          </div>
          <div className='docAsideOpenMenu fixed hidden right-3.5 top-[80vh] rounded-[50%] p-3 bg-[var(--light-main-color)] flex justify-center items-center'>
            <div className="i-carbon-menu text-2xl"></div>
          </div>
      </div>
    )
  }
  export default Interview