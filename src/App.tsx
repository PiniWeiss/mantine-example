import { AppShell, Burger, Group, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { SettingsForm } from './components/SettingsForm';
import { TechStatCard } from './components/TechStatCard';

function App() {
  const [opened, { toggle }] = useDisclosure();

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{ width: 300, breakpoint: 'sm', collapsed: { mobile: !opened } }}
      padding="md"
    >
      <AppShell.Header>
        <Group h="100%" px="md">
          <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
          <Title order={3}>לוח בקרה</Title>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md">
        <TechStatCard />
      </AppShell.Navbar>

      <AppShell.Main>
        <SettingsForm />
      </AppShell.Main>
    </AppShell>
  );
}

export default App;