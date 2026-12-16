import{j as e}from"./jsx-runtime-u17CrQMm.js";import{S as c}from"./Stack-CsRQMg7M.js";import{S as p}from"./StatusMessage-Cuqhf2Ri.js";import{S as s}from"./Skeleton-C7gCsTfv.js";import"./classNames-CN4lTu6a.js";import"./iframe-Bv7oeH7y.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-6TeTkeb-.js";import"./iconSizeContext-VsZGM_cU.js";import"./Text-DrCnfOFi.js";import"./children-DQhJ7wpc.js";const y={title:"Skeleton",component:s,tags:["autodocs"],parameters:{docs:{description:{component:"A placeholder in the shape of content that is still loading. It is hidden from assistive technology, so its host sets `aria-busy` on the region it fills and renders a visually hidden status message outside it, with no visible loading text or spinner. There is no design. Reduced motion stops the pulse."}}}},l=[m=>e.jsx(c,{width:"sm",children:m()})],r={},t={args:{lines:3,width:"md"}},a={decorators:l,render:()=>e.jsxs(c,{spacing:2,children:[e.jsx(s,{size:"xxl",width:"md"}),e.jsx(s,{size:"xl",width:"lg"}),e.jsx(s,{size:"lg"}),e.jsx(s,{}),e.jsx(s,{size:"sm",width:"lg"})]})},n={decorators:l,render:()=>e.jsxs(c,{spacing:2,children:[e.jsx(s,{width:"sm"}),e.jsx(s,{width:"md"}),e.jsx(s,{width:"lg"}),e.jsx(s,{width:"full"})]})},o={decorators:l,render:()=>e.jsxs(c,{spacing:2,children:[e.jsx(s,{width:"md"}),e.jsx(s,{width:"md",align:"center"}),e.jsx(s,{width:"md",align:"end"})]})},i={render:()=>e.jsx("div",{style:{aspectRatio:"3 / 2",width:"24rem"},children:e.jsx(s,{shape:"block"})})},d={name:"With a status message",decorators:l,render:()=>e.jsxs(e.Fragment,{children:[e.jsxs("div",{"aria-busy":"true",children:[e.jsx(s,{size:"xl",width:"md"}),e.jsx(s,{lines:3,width:"lg"})]}),e.jsx(p,{visuallyHidden:!0,children:"Loading…"})]})},b=["Default","Paragraph","Sizes","Widths","Alignments","Block","WithStatus"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    lines: 3,
    width: 'md'
  }
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  decorators: narrow,
  render: () => <Stack spacing={2}>
      <Skeleton size="xxl" width="md" />
      <Skeleton size="xl" width="lg" />
      <Skeleton size="lg" />
      <Skeleton />
      <Skeleton size="sm" width="lg" />
    </Stack>
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  decorators: narrow,
  render: () => <Stack spacing={2}>
      <Skeleton width="sm" />
      <Skeleton width="md" />
      <Skeleton width="lg" />
      <Skeleton width="full" />
    </Stack>
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  decorators: narrow,
  render: () => <Stack spacing={2}>
      <Skeleton width="md" />
      <Skeleton width="md" align="center" />
      <Skeleton width="md" align="end" />
    </Stack>
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    aspectRatio: '3 / 2',
    width: '24rem'
  }}>
      <Skeleton shape="block" />
    </div>
}`,...i.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'With a status message',
  decorators: narrow,
  render: () => <>
      <div aria-busy="true">
        <Skeleton size="xl" width="md" />
        <Skeleton lines={3} width="lg" />
      </div>
      <StatusMessage visuallyHidden>Loading…</StatusMessage>
    </>
}`,...d.parameters?.docs?.source}}};export{o as Alignments,i as Block,r as Default,t as Paragraph,a as Sizes,n as Widths,d as WithStatus,b as __namedExportsOrder,y as default};
