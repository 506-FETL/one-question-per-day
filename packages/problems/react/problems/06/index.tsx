import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import Description from './README.mdx'
import Request from './Request'

export default function Problem() {
  return (
    <Problems>
      <ProblemDescription>
        <Description />
      </ProblemDescription>
      <ProblemAnswer title="我的练习 · 资源查询" instruction="先后选择两个资源，再试一次失败和暂停。">
        <Request />
      </ProblemAnswer>
    </Problems>
  )
}
