import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import Description from './README.mdx'
import UpdateEffect from './UpdateEffect'

export default function Problem() {
  return (
    <Problems>
      <ProblemDescription>
        <Description />
      </ProblemDescription>
      <ProblemAnswer title="我的练习 · 更新记录" instruction="改变数量，对照当前值和最近一次更新记录。">
        <UpdateEffect />
      </ProblemAnswer>
    </Problems>
  )
}
