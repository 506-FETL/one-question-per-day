import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import Counter from './Counter'
import Description from './README.mdx'

export default function Problem() {
  return (
    <Problems>
      <ProblemDescription>
        <Description />
      </ProblemDescription>
      <ProblemAnswer title="我的练习 · 计分牌" instruction="交替加减，观察中间的比分。">
        <Counter />
      </ProblemAnswer>
    </Problems>
  )
}
