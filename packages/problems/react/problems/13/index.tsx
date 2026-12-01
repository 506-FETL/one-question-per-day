import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import FocusRegion from './FocusRegion'
import Description from './README.mdx'

export default function Problem() {
  return (
    <Problems>
      <ProblemDescription>
        <Description />
      </ProblemDescription>
      <ProblemAnswer title="我的练习 · 姓名输入区" instruction="用 Tab 在两个输入框与区域外按钮之间移动。">
        <FocusRegion />
      </ProblemAnswer>
    </Problems>
  )
}
