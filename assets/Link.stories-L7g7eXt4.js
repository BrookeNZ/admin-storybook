import{j as r}from"./jsx-runtime-u17CrQMm.js";import{L as c}from"./Link-DRNzcX72.js";import{a as d,B as p,F as m}from"./icons-DOjFVvtC.js";import"./iframe-Bp4XEeWu.js";import"./preload-helper-PPVm8Dsz.js";import"./i18n-gcXbswCU.js";import"./IconLabel-gM4A6eQb.js";import"./linkContext-CBN41KYV.js";import"./classNames-CN4lTu6a.js";import"./iconSizeContext-dDnTHWTD.js";const j={title:"Link",component:c,tags:["autodocs"],parameters:{docs:{description:{component:"These stories render the default plain anchor; inside the admin the chrome provides its router link through LinkContext."}}},args:{href:"/admin/pages/edit/show/1",children:"About us"}},e={},t={render:i=>r.jsxs("p",{children:["This page links to ",r.jsx(c,{...i})," and two other pages."]})},o={args:{children:"Next page",icon:r.jsx(m,{})}},s={args:{children:"Back to the list",icon:r.jsx(p,{}),iconPosition:"start"}},a={args:{href:"https://docs.silverstripe.org/",external:!0,children:"Read the user guide",icon:r.jsx(d,{})}},n={args:{children:"Our guides to growing clumping and running bamboo in small city gardens, and how to reach the team that writes them"}},L=["Default","InText","WithIcon","IconAtStart","External","LongText"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"{}",...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <p>
      This page links to <Link {...args} /> and two other pages.
    </p>
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Next page',
    icon: <ForwardIcon />
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Back to the list',
    icon: <BackIcon />,
    iconPosition: 'start'
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    href: 'https://docs.silverstripe.org/',
    external: true,
    children: 'Read the user guide',
    icon: <ExportIcon />
  }
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Our guides to growing clumping and running bamboo in small city gardens, and how to reach the team that writes them'
  }
}`,...n.parameters?.docs?.source}}};export{e as Default,a as External,s as IconAtStart,t as InText,n as LongText,o as WithIcon,L as __namedExportsOrder,j as default};
