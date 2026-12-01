import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import ArrayState from './ArrayState'
import Description from './README.mdx'

export default function Problem() {
  return (
    <Problems>
      <ProblemDescription>
        <Description />
      </ProblemDescription>
      <ProblemAnswer title="我的练习 · 列表编辑" instruction="追加数字或删除第二项，对照列表顺序。">
        <ArrayState />
      </ProblemAnswer>
    </Problems>
  )
}
