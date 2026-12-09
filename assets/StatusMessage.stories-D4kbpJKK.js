import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as m}from"./iframe-Bp4XEeWu.js";import{S as g}from"./StatusMessage-SUqGTP7c.js";import{u as p}from"./useLoadingDelay-BAc2eSFh.js";import"./preload-helper-PPVm8Dsz.js";import"./Spinner-CJB11uVB.js";import"./classNames-CN4lTu6a.js";const h=()=>{const[s,i]=m.useState(!1),c=p(s),l=u=>{i(!0),window.setTimeout(()=>i(!1),u)};return e.jsxs("div",{"aria-busy":s,children:[e.jsx("button",{type:"button",onClick:()=>l(200),children:"Load for 0.2 s"})," ",e.jsx("button",{type:"button",onClick:()=>l(2e3),children:"Load for 2 s"}),e.jsx(g,{loading:s||c,children:c?"Loading…":!s&&"Loaded"})]})},S={title:"StatusMessage",component:g,tags:["autodocs"],args:{children:"Loading form…"}},r={args:{loading:!0}},a={name:"Loading, before the delay",args:{loading:!0,children:null},parameters:{docs:{description:{story:"The live region holds one line and draws nothing until `useLoadingDelay` shows the loading state."}}}},o={name:"Loading, through useLoadingDelay",render:()=>e.jsx(h,{}),parameters:{docs:{description:{story:"A 0.2 s load shows no loading state. A 2 s load shows it after 0.3 s and for at least 0.5 s."}}}},n={args:{children:"42 versions"}},t={args:{children:""}},d={args:{children:'No pages match "bamboo growing guide 2025 for hedges, screens and sheltered courtyard gardens"'}},j=["Loading","LoadingBeforeTheDelay","DelayedLoading","Result","Empty","LongText"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    loading: true
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Loading, before the delay',
  args: {
    loading: true,
    children: null
  },
  parameters: {
    docs: {
      description: {
        story: 'The live region holds one line and draws nothing until \`useLoadingDelay\` shows the loading state.'
      }
    }
  }
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Loading, through useLoadingDelay',
  render: () => <DelayedLoad />,
  parameters: {
    docs: {
      description: {
        story: 'A 0.2 s load shows no loading state. A 2 s load shows it after 0.3 s and for at least 0.5 s.'
      }
    }
  }
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    children: '42 versions'
  }
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    children: ''
  }
}`,...t.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'No pages match "bamboo growing guide 2025 for hedges, screens and sheltered courtyard gardens"'
  }
}`,...d.parameters?.docs?.source}}};export{o as DelayedLoading,t as Empty,r as Loading,a as LoadingBeforeTheDelay,d as LongText,n as Result,j as __namedExportsOrder,S as default};
