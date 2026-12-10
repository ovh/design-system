import { TABS_VARIANT, Tab, TabContent, TabList, Tabs } from '../../src';

export default {
  component: Tabs,
  title: 'Tests accessibility',
};

export const Default = () => (
  <Tabs defaultValue="tab1">
    <TabList>
      <Tab value="tab1">Tab 1</Tab>
      <Tab value="tab2">Tab 2</Tab>
      <Tab value="tab3">Tab 3</Tab>
    </TabList>

    <TabContent value="tab1"><p>Content 1</p></TabContent>
    <TabContent value="tab2"><p>Content 2</p></TabContent>
    <TabContent value="tab3"><p>Content 3</p></TabContent>
  </Tabs>
);

export const Disabled = () => (
  <Tabs defaultValue="tab1">
    <TabList>
      <Tab value="tab1">Tab 1</Tab>
      <Tab disabled value="tab2">Tab 2</Tab>
      <Tab value="tab3">Tab 3</Tab>
    </TabList>

    <TabContent value="tab1"><p>Content 1</p></TabContent>
    <TabContent value="tab2"><p>Content 2</p></TabContent>
    <TabContent value="tab3"><p>Content 3</p></TabContent>
  </Tabs>
);

export const Switch = () => (
  <Tabs defaultValue="tab1" variant={ TABS_VARIANT.switch }>
    <TabList>
      <Tab value="tab1">Tab 1</Tab>
      <Tab value="tab2">Tab 2</Tab>
      <Tab value="tab3">Tab 3</Tab>
    </TabList>

    <TabContent value="tab1"><p>Content 1</p></TabContent>
    <TabContent value="tab2"><p>Content 2</p></TabContent>
    <TabContent value="tab3"><p>Content 3</p></TabContent>
  </Tabs>
);

export const WithArrows = () => (
  <div style={{ width: '300px' }}>
    <Tabs defaultValue="tab1" withArrows>
      <TabList>
        <Tab value="tab1">Tab 1</Tab>
        <Tab value="tab2">Tab 2</Tab>
        <Tab value="tab3">Tab 3</Tab>
        <Tab value="tab4">Tab 4</Tab>
        <Tab value="tab5">Tab 5</Tab>
        <Tab value="tab6">Tab 6</Tab>
      </TabList>

      <TabContent value="tab1"><p>Content 1</p></TabContent>
      <TabContent value="tab2"><p>Content 2</p></TabContent>
      <TabContent value="tab3"><p>Content 3</p></TabContent>
      <TabContent value="tab4"><p>Content 4</p></TabContent>
      <TabContent value="tab5"><p>Content 5</p></TabContent>
      <TabContent value="tab6"><p>Content 6</p></TabContent>
    </Tabs>
  </div>
);
