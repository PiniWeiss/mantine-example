import { Card, Text, Badge, Group, Stack } from '@mantine/core';

export function TechStatCard() {
  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <Stack gap="xs">
        <Group justify="space-between">
          <Text fw={500}>סטטוס פרויקט</Text>
          <Badge color="green">פעיל</Badge>
        </Group>

        <Text size="sm" c="dimmed">
          השרת מוגדר ומגיב בצורה תקינה לבקשות ה-Frontend.
        </Text>
      </Stack>
    </Card>
  );
}