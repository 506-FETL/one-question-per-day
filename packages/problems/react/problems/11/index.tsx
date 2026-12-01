import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import EffectOnce from './EffectOnce'
import Description from './README.mdx'

export default function Problem() {
  return (
    <Problems>
      <ProblemDescription>
        <Description />
      </ProblemDescription>
      <ProblemAnswer title="我的练习 · 挂载与清理记录" instruction="显示、隐藏子组件两次，按顺序读日志。">
        <EffectOnce />
      </ProblemAnswer>
    </Problems>
  )
}
