import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import Previous from './Previous'
import Description from './README.mdx'

export default function Problem() {
  return (
    <Problems>
      <ProblemDescription>
        <Description />
      </ProblemDescription>
      <ProblemAnswer title="我的练习 · 当前值与上次值" instruction="逐次增加数值，对照同一行里的两次读数。">
        <Previous />
      </ProblemAnswer>
    </Problems>
  )
}
