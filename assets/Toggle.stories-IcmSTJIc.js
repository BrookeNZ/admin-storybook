import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as v}from"./iframe-Bp4XEeWu.js";import{T as u}from"./Toggle-B3m0kM9z.js";import"./preload-helper-PPVm8Dsz.js";import"./classNames-CN4lTu6a.js";const{fn:h}=__STORYBOOK_MODULE_TEST__,O={title:"Toggle",component:u,tags:["autodocs"],args:{"aria-label":"Stage",value:"draft",onChange:h(),options:[{value:"draft",label:"Draft"},{value:"live",label:"Published"}]}},c=({value:a,onChange:p,...g})=>{const[b,m]=v.useState(a);return e.jsx(u,{...g,value:b,onChange:d=>{p(d),m(d)}})},r=a=>e.jsx(c,{...a}),s={render:r},l={args:{value:"live"},render:r},n={args:{"aria-label":"Preview size",value:"desktop",options:[{value:"mobile",label:"Mobile"},{value:"tablet",label:"Tablet"},{value:"desktop",label:"Desktop"}]},render:r},o={args:{options:[{value:"draft",label:"Draft"},{value:"live",label:"Published",disabled:!0}]},render:r},t={args:{"aria-label":void 0,"aria-labelledby":"toggle-heading"},render:a=>e.jsxs(e.Fragment,{children:[e.jsx("p",{id:"toggle-heading",children:"Show the page as"}),e.jsx(c,{...a})]})},i={args:{options:[{value:"draft",label:"Draft with unpublished changes"},{value:"live",label:"Published on the live site"}]},render:r},_=["Default","SecondSelected","ThreeOptions","DisabledOption","LabelledByText","LongText"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render
}`,...s.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    value: 'live'
  },
  render
}`,...l.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': undefined,
    'aria-labelledby': 'toggle-heading'
  },
  render: args => <>
      <p id="toggle-heading">Show the page as</p>
      <ControlledToggle {...args} />
    </>
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source}}};export{s as Default,o as DisabledOption,t as LabelledByText,i as LongText,l as SecondSelected,n as ThreeOptions,_ as __namedExportsOrder,O as default};
