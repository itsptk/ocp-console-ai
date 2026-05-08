import type { FormEvent } from 'react'
import { useState } from 'react'
import {
  Button,
  Form,
  FormGroup,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  TextInput,
} from '@patternfly/react-core'
import { useDemoState } from '../state/demoState'

type Props = {
  isOpen: boolean
  onClose: () => void
}

export const CreateConfigMapModal = ({ isOpen, onClose }: Props) => {
  const { projects, createConfigMap } = useDemoState()
  const [name, setName] = useState('')
  const [project, setProject] = useState(projects[0]?.name ?? 'sally-project')

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!name.trim()) return
    createConfigMap({ name: name.trim(), project })
    setName('')
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalHeader title="Create ConfigMap" />
      <ModalBody>
        <Form onSubmit={onSubmit}>
          <FormGroup label="Name" isRequired fieldId="configmap-name">
            <TextInput
              id="configmap-name"
              value={name}
              onChange={(_, value) => setName(value)}
              placeholder="app-settings"
            />
          </FormGroup>
          <FormGroup label="Project" isRequired fieldId="configmap-project">
            <TextInput
              id="configmap-project"
              value={project}
              onChange={(_, value) => setProject(value)}
            />
          </FormGroup>
        </Form>
      </ModalBody>
      <ModalFooter>
        <Button key="confirm" onClick={onSubmit}>
          Create
        </Button>
        <Button key="cancel" variant="link" onClick={onClose}>
          Cancel
        </Button>
      </ModalFooter>
    </Modal>
  )
}
