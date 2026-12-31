import { Modal, type DialogProps } from './Modal'

export function Drawer(props: DialogProps) {
  return <Modal {...props} drawer />
}
