import{j as e}from"./jsx-runtime-u17CrQMm.js";import{T as l}from"./TabStrip-BSkdEfqq.js";import"./iframe-DttwC-UU.js";import"./preload-helper-PPVm8Dsz.js";import"./fieldLayoutContext-DAHDVJin.js";import"./linkContext-A2A3d-RT.js";import"./tabStripRuleContext-7OfBDBJa.js";import"./children-PqTsRWE8.js";import"./classNames-CN4lTu6a.js";import"./InvalidMark-BSK4LANo.js";import"./Text-DrCnfOFi.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./icons-B-MB8jhI.js";import"./Icon-CexA2mI7.js";import"./iconSizeContext-BuR99xQB.js";const P={title:"TabStrip",component:l,tags:["autodocs"],parameters:{docs:{description:{component:"The page edit tab bar and the section header's tabs. The strip draws the tabs only; the caller supplies the semantics, as these stories do with a nav and aria-current. Arrow-key movement belongs to Tabs (Structure)."}}},args:{items:[{value:"content",label:"Content",href:"/admin/pages/edit/show/1",current:!0},{value:"settings",label:"Settings",href:"/admin/pages/settings/show/1"},{value:"history",label:"History",href:"/admin/pages/history/show/1"}]}},n={render:a=>e.jsx("nav",{"aria-label":"Page views",children:e.jsx(l,{...a})})},r={args:{variant:"lined"},render:a=>e.jsx("nav",{"aria-label":"Page views",children:e.jsx(l,{...a})})},t={args:{variant:"lined",items:[{value:"content",label:"Content",current:!0,invalid:!0},{value:"settings",label:"Settings",invalid:!0},{value:"history",label:"History"}]}},s={args:{variant:"lined",items:[{value:"pages",label:"Pages",badge:12,current:!0},{value:"files",label:"Files",badge:0},{value:"links",label:"Broken links",badge:3,invalid:!0},{value:"reports",label:"Reports"}]}},i={args:{variant:"lined",items:[{value:"content",label:"Main content",href:"#content",current:!0},{value:"dependent",label:"Dependent pages",href:"#dependent"},{value:"settings",label:"Settings",href:"#settings"},{value:"metadata",label:"Search engine metadata and social sharing",href:"#metadata"},{value:"history",label:"History",href:"#history"},{value:"reports",label:"Broken links and reports",href:"#reports"},{value:"permissions",label:"Permissions for editors and authors",href:"#permissions"}]},render:a=>e.jsx("nav",{"aria-label":"Page sections",children:e.jsx(l,{...a})})},T=["Links","Lined","Invalid","WithBadges","Overflowing"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: args => <nav aria-label="Page views">
      <TabStrip {...args} />
    </nav>
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'lined'
  },
  render: args => <nav aria-label="Page views">
      <TabStrip {...args} />
    </nav>
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'lined',
    items: [{
      value: 'content',
      label: 'Content',
      current: true,
      invalid: true
    }, {
      value: 'settings',
      label: 'Settings',
      invalid: true
    }, {
      value: 'history',
      label: 'History'
    }]
  }
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'lined',
    items: [{
      value: 'pages',
      label: 'Pages',
      badge: 12,
      current: true
    }, {
      value: 'files',
      label: 'Files',
      badge: 0
    }, {
      value: 'links',
      label: 'Broken links',
      badge: 3,
      invalid: true
    }, {
      value: 'reports',
      label: 'Reports'
    }]
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source}}};export{t as Invalid,r as Lined,n as Links,i as Overflowing,s as WithBadges,T as __namedExportsOrder,P as default};
