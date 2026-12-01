import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import Description from './README.mdx'
import Timeout from './Timeout'

export default function Problem() {
  return (
    <Problems>
      <ProblemDescription>
        <Description />
      </ProblemDescription>
      <ProblemAnswer title="我的练习 · 延迟抄录" instruction="开始计时后修改文字，或在到期前取消。">
        <Timeout />
      </ProblemAnswer>
    </Problems>
  )
}
