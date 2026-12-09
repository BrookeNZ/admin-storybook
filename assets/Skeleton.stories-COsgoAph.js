import{j as e}from"./jsx-runtime-u17CrQMm.js";import{S as s}from"./Skeleton-B903cVsJ.js";import"./classNames-CN4lTu6a.js";const h={title:"Skeleton",component:s,tags:["autodocs"],parameters:{docs:{description:{component:"A placeholder in the shape of content that is still loading. It is hidden from assistive technology, so its host sets `aria-busy` on the region it fills and renders a visually hidden status message outside it, with no visible loading text or spinner. There is no design. Reduced motion stops the pulse."}}}},r={},t={args:{lines:3,width:"md"}},i={render:()=>e.jsxs("div",{style:{display:"grid",gap:"1rem",maxWidth:"40rem"},children:[e.jsx(s,{size:"xxl",width:"md"}),e.jsx(s,{size:"xl",width:"lg"}),e.jsx(s,{size:"lg"}),e.jsx(s,{})]})},n={render:()=>e.jsxs("div",{style:{display:"grid",gap:"1rem",maxWidth:"40rem"},children:[e.jsx(s,{width:"sm"}),e.jsx(s,{width:"md"}),e.jsx(s,{width:"lg"}),e.jsx(s,{width:"full"})]})},a={render:()=>e.jsxs("div",{style:{display:"grid",gap:"1rem",maxWidth:"40rem"},children:[e.jsx(s,{width:"md"}),e.jsx(s,{width:"md",align:"center"}),e.jsx(s,{width:"md",align:"end"})]})},d={render:()=>e.jsx("div",{style:{aspectRatio:"3 / 2",width:"24rem"},children:e.jsx(s,{shape:"block"})})},o={name:"With a status message",render:()=>e.jsxs("div",{style:{maxWidth:"40rem"},children:[e.jsxs("div",{"aria-busy":"true",children:[e.jsx(s,{size:"xl",width:"md"}),e.jsx(s,{lines:3,width:"lg"})]}),e.jsx("p",{className:"admin-visually-hidden",role:"status",children:"Loading…"})]})},p=["Default","Paragraph","Sizes","Widths","Alignments","Block","WithStatus"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    lines: 3,
    width: 'md'
  }
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'grid',
    gap: '1rem',
    maxWidth: '40rem'
  }}>
      <Skeleton size="xxl" width="md" />
      <Skeleton size="xl" width="lg" />
      <Skeleton size="lg" />
      <Skeleton />
    </div>
}`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'grid',
    gap: '1rem',
    maxWidth: '40rem'
  }}>
      <Skeleton width="sm" />
      <Skeleton width="md" />
      <Skeleton width="lg" />
      <Skeleton width="full" />
    </div>
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'grid',
    gap: '1rem',
    maxWidth: '40rem'
  }}>
      <Skeleton width="md" />
      <Skeleton width="md" align="center" />
      <Skeleton width="md" align="end" />
    </div>
}`,...a.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    aspectRatio: '3 / 2',
    width: '24rem'
  }}>
      <Skeleton shape="block" />
    </div>
}`,...d.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'With a status message',
  render: () => <div style={{
    maxWidth: '40rem'
  }}>
      <div aria-busy="true">
        <Skeleton size="xl" width="md" />
        <Skeleton lines={3} width="lg" />
      </div>
      <p className="admin-visually-hidden" role="status">
        Loading…
      </p>
    </div>
}`,...o.parameters?.docs?.source}}};export{a as Alignments,d as Block,r as Default,t as Paragraph,i as Sizes,n as Widths,o as WithStatus,p as __namedExportsOrder,h as default};
