import { TextInput, Button, Group, Box, Switch, Text } from '@mantine/core';
import { useForm } from '@mantine/form';

export function SettingsForm() {
  const form = useForm({
    initialValues: {
      username: 'PiniW',
      email: 'pini@example.com',
      notifications: true,
    },
    validate: {
      username: (value) => (value.length < 3 ? 'שם משתמש חייב להיות לפחות 3 תווים' : null),
      email: (value) => (/^\S+@\S+$/.test(value) ? null : 'אימייל לא תקין'),
    },
  });

  return (
    <Box component="form" onSubmit={form.onSubmit((values) => console.log(values))}>
      <TextInput
        label="שם משתמש"
        placeholder="הכנס שם משתמש"
        {...form.getInputProps('username')}
      />

      <TextInput
        label="אימייל"
        placeholder="your@email.com"
        mt="md"
        {...form.getInputProps('email')}
      />

      <Switch
        label="קבלת התראות"
        mt="md"
        type="checkbox"
        {...form.getInputProps('notifications', { type: 'checkbox' })}
      />

      {/* תצוגה מותנית מבוססת סטטוס השינוי בטופס */}
      {form.isDirty() && (
        <Text c="warning" size="sm" mt="xs">
          * יש לך שינויים לא שמורים בטופס
        </Text>
      )}

      <Group justify="flex-end" mt="xl">
        <Button 
          type="button" 
          variant="subtle" 
          disabled={!form.isDirty()} 
          onClick={() => form.reset()}
        >
          איפוס שינויים
        </Button>
        
        <Button type="submit" disabled={!form.isDirty()}>
          שמירת הגדרות
        </Button>
      </Group>
    </Box>
  );
}