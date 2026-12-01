import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import Hover from './Hover'
import Description from './README.mdx'

export default function Problem() {
  return (
    <Problems>
      <ProblemDescription>
        <Description />
      </ProblemDescription>
      <ProblemAnswer title="我的练习 · 悬停区域" instruction="将指针移入框内，再移出边界。">
        <Hover />
      </ProblemAnswer>
    </Problems>
  )
}
