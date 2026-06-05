import { Modal, Button } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';

export function FeedbackModal() {
  const [opened, { open, close }] = useDisclosure(false);

  return (
    <>
      <Modal opened={opened} onClose={close} title="אישור פעולה">
        <p>האם אתה בטוח שברצונך לבצע את השינוי?</p>
      </Modal>

      <Button onClick={open} color="red">מחק רשומה</Button>
    </>
  );
}