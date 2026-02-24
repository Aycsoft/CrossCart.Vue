/**
 * @Description: 获取事件目标的父节点，直到找到指定标签名的节点
 * @Date 2025-07-22
 * @Author Yang
 */
export default function useParentNode(e: PointerEvent | MouseEvent, labelName: string) {
  let node: any = e.target
  while (node.tagName !== labelName.toUpperCase()) {
    node = node?.parentNode
  }
  return node
}
