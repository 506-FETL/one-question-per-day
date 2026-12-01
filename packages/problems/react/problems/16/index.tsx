import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import IsMounted from './IsMounted'
import Description from './README.mdx'

export default function Problem() {
  return (
    <Problems>
      <ProblemDescription>
        <Description />
      </ProblemDescription>
      <ProblemAnswer title="我的练习 · 异步任务" instruction="在任务结束前隐藏子组件，再重新打开。">
        <IsMounted />
      </ProblemAnswer>
    </Problems>
  )
}
