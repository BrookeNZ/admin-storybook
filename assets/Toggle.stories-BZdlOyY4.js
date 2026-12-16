import{j as a}from"./jsx-runtime-u17CrQMm.js";import{r as v}from"./iframe-DqrstsPW.js";import{S as h}from"./Stack-CsRQMg7M.js";import{T as f}from"./Text-DrCnfOFi.js";import{T as c}from"./Toggle-BF2jpL3e.js";import"./preload-helper-PPVm8Dsz.js";import"./classNames-CN4lTu6a.js";const{fn:S}=__STORYBOOK_MODULE_TEST__,P={title:"Toggle",component:c,tags:["autodocs"],args:{"aria-label":"Stage",value:"draft",onChange:S(),options:[{value:"draft",label:"Draft"},{value:"live",label:"Published"}]}},u=({value:e,onChange:p,...g})=>{const[b,m]=v.useState(e);return a.jsx(c,{...g,value:b,onChange:d=>{p(d),m(d)}})},r=e=>a.jsx(u,{...e}),s={render:r},l={args:{value:"live"},render:r},t={args:{"aria-label":"Preview size",value:"desktop",options:[{value:"mobile",label:"Mobile"},{value:"tablet",label:"Tablet"},{value:"desktop",label:"Desktop"}]},render:r},n={args:{options:[{value:"draft",label:"Draft"},{value:"live",label:"Published",disabled:!0}]},render:r},o={args:{"aria-label":void 0,"aria-labelledby":"toggle-heading"},render:e=>a.jsxs(h,{spacing:1,align:"start",children:[a.jsx(f,{id:"toggle-heading",children:"Show the page as"}),a.jsx(u,{...e})]})},i={args:{options:[{value:"draft",label:"Draft with unpublished changes"},{value:"live",label:"Published on the live site"}]},render:r},w=["Default","SecondSelected","ThreeOptions","DisabledOption","LabelledByText","LongText"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render
}`,...s.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    value: 'live'
  },
  render
}`,...l.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Preview size',
    value: 'desktop',
    options: [{
      value: 'mobile',
      label: 'Mobile'
    }, {
      value: 'tablet',
      label: 'Tablet'
    }, {
      value: 'desktop',
      label: 'Desktop'
    }]
  },
  render
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    options: [{
      value: 'draft',
      label: 'Draft'
    }, {
      value: 'live',
      label: 'Published',
      disabled: true
    }]
  },
  render
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': undefined,
    'aria-labelledby': 'toggle-heading'
  },
  render: args => <Stack spacing={1} align="start">
      <Text id="toggle-heading">Show the page as</Text>
      <ControlledToggle {...args} />
    </Stack>
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    options: [{
      value: 'draft',
      label: 'Draft with unpublished changes'
    }, {
      value: 'live',
      label: 'Published on the live site'
    }]
  },
  render
}`,...i.parameters?.docs?.source}}};export{s as Default,n as DisabledOption,o as LabelledByText,i as LongText,l as SecondSelected,t as ThreeOptions,w as __namedExportsOrder,P as default};
