import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as L}from"./iframe-DqrstsPW.js";import{B as m}from"./Button-CdgXuAB5.js";import{S as p}from"./Stack-CsRQMg7M.js";import{S as u}from"./StatusMessage-BeQ29ZGG.js";import{u as y}from"./useLoadingDelay-PT1Kteh6.js";import"./preload-helper-PPVm8Dsz.js";import"./ButtonBase-BUwrTxLR.js";import"./linkContext-DwcoPIVT.js";import"./children-C88kILqT.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-DGmnkSTz.js";import"./classNames-CN4lTu6a.js";import"./Icon-xjKScHUR.js";import"./Text-DrCnfOFi.js";const f=()=>{const[r,c]=L.useState(!1),g=y(r),l=h=>{c(!0),window.setTimeout(()=>c(!1),h)};return e.jsxs(p,{spacing:2,"aria-busy":r,children:[e.jsxs(p,{direction:"row",spacing:1,children:[e.jsx(m,{variant:"secondary",onClick:()=>l(200),children:"Load for 0.2 s"}),e.jsx(m,{variant:"secondary",onClick:()=>l(2e3),children:"Load for 2 s"})]}),e.jsx(u,{loading:r||g,children:g?"Loading…":!r&&"Loaded"})]})},N={title:"StatusMessage",component:u,tags:["autodocs"],args:{children:"Loading form…"}},a={args:{loading:!0}},o={args:{loading:!0,children:"Loading the preview"}},s={name:"Loading, before the delay",args:{loading:!0,children:null},parameters:{docs:{description:{story:"The live region holds one line and draws nothing until `useLoadingDelay` shows the loading state."}}}},n={name:"Loading, through useLoadingDelay",render:()=>e.jsx(f,{}),parameters:{docs:{description:{story:"A 0.2 s load shows no loading state. A 2 s load shows it after 0.3 s and for at least 0.5 s."}}}},t={args:{children:"42 versions"}},d={args:{children:""}},i={args:{children:'No pages match "bamboo growing guide 2025 for hedges, screens and sheltered courtyard gardens"'}},_=["Loading","LoadingAnotherRegion","LoadingBeforeTheDelay","DelayedLoading","Result","Empty","LongText"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    loading: true
  }
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    loading: true,
    children: 'Loading the preview'
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'Loading, through useLoadingDelay',
  render: () => <DelayedLoad />,
  parameters: {
    docs: {
      description: {
        story: 'A 0.2 s load shows no loading state. A 2 s load shows it after 0.3 s and for at least 0.5 s.'
      }
    }
  }
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    children: '42 versions'
  }
}`,...t.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    children: ''
  }
}`,...d.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'No pages match "bamboo growing guide 2025 for hedges, screens and sheltered courtyard gardens"'
  }
}`,...i.parameters?.docs?.source}}};export{n as DelayedLoading,d as Empty,a as Loading,o as LoadingAnotherRegion,s as LoadingBeforeTheDelay,i as LongText,t as Result,_ as __namedExportsOrder,N as default};
