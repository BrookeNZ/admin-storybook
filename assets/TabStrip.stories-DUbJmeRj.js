import{j as e}from"./jsx-runtime-u17CrQMm.js";import{T as t}from"./TabStrip-BOIRvcyk.js";import"./iframe-Bp4XEeWu.js";import"./preload-helper-PPVm8Dsz.js";import"./fieldLayoutContext-Cmi6fAri.js";import"./linkContext-CBN41KYV.js";import"./classNames-CN4lTu6a.js";const h={title:"TabStrip",component:t,tags:["autodocs"],parameters:{docs:{description:{component:"The page edit tab bar and the section header's tabs. The strip draws the tabs only; the caller supplies the semantics, as these stories do with a nav and aria-current. Arrow-key movement belongs to Tabs (Structure)."}}},args:{items:[{value:"content",label:"Content",href:"/admin/pages/edit/show/1",current:!0},{value:"settings",label:"Settings",href:"/admin/pages/settings/show/1"},{value:"history",label:"History",href:"/admin/pages/history/show/1"}]}},r={render:a=>e.jsx("nav",{"aria-label":"Page views",children:e.jsx(t,{...a})})},n={args:{variant:"lined"},render:a=>e.jsx("nav",{"aria-label":"Page views",children:e.jsx(t,{...a})})},s={args:{variant:"lined",items:[{value:"content",label:"Main content",href:"#content",current:!0},{value:"dependent",label:"Dependent pages",href:"#dependent"},{value:"settings",label:"Settings",href:"#settings"},{value:"metadata",label:"Search engine metadata and social sharing",href:"#metadata"},{value:"history",label:"History",href:"#history"},{value:"reports",label:"Broken links and reports",href:"#reports"},{value:"permissions",label:"Permissions for editors and authors",href:"#permissions"}]},render:a=>e.jsx("nav",{"aria-label":"Page sections",children:e.jsx(t,{...a})})},g=["Links","Lined","Overflowing"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: args => <nav aria-label="Page views">
      <TabStrip {...args} />
    </nav>
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'lined'
  },
  render: args => <nav aria-label="Page views">
      <TabStrip {...args} />
    </nav>
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'lined',
    items: [{
      value: 'content',
      label: 'Main content',
      href: '#content',
      current: true
    }, {
      value: 'dependent',
      label: 'Dependent pages',
      href: '#dependent'
    }, {
      value: 'settings',
      label: 'Settings',
      href: '#settings'
    }, {
      value: 'metadata',
      label: 'Search engine metadata and social sharing',
      href: '#metadata'
    }, {
      value: 'history',
      label: 'History',
      href: '#history'
    }, {
      value: 'reports',
      label: 'Broken links and reports',
      href: '#reports'
    }, {
      value: 'permissions',
      label: 'Permissions for editors and authors',
      href: '#permissions'
    }]
  },
  render: args => <nav aria-label="Page sections">
      <TabStrip {...args} />
    </nav>
}`,...s.parameters?.docs?.source}}};export{n as Lined,r as Links,s as Overflowing,g as __namedExportsOrder,h as default};
