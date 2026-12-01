import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import ProxyState from './ProxyState'
import Description from './README.mdx'

export default function Problem() {
  return (
    <Problems>
      <ProblemDescription>
        <Description />
      </ProblemDescription>
      <ProblemAnswer title="我的练习 · 按字段订阅" instruction="分别写入计数和备注，对照两处读数。">
        <ProxyState />
      </ProblemAnswer>
    </Problems>
  )
}
