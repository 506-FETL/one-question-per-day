import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import FirstRender from './FirstRender'
import Description from './README.mdx'

export default function Problem() {
  return (
    <Problems>
      <ProblemDescription>
        <Description />
      </ProblemDescription>
      <ProblemAnswer title="我的练习 · 渲染阶段" instruction="点「更新」触发一次渲染，查看阶段文字。">
        <FirstRender />
      </ProblemAnswer>
    </Problems>
  )
}
