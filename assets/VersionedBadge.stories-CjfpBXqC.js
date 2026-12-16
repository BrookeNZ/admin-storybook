import{j as t}from"./jsx-runtime-u17CrQMm.js";import{S as n}from"./Stack-CsRQMg7M.js";import{V as a}from"./VersionedBadge-C4yuRHFS.js";import"./classNames-CN4lTu6a.js";import"./Badge-BDEcipIs.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";const i=["draft","modified","live","archived"],f={title:"VersionedBadge",component:a,tags:["autodocs"],parameters:{docs:{description:{component:"Draft and modified take the site tree tag; live and archived follow the legacy VersionedBadge."}}},args:{status:"draft"}},e={render:o=>t.jsx(n,{direction:"row",align:"center",spacing:2,children:i.map(r=>t.jsx(a,{...o,status:r},r))})},s={args:{status:"live",children:"Published"}},h=["Statuses","OwnLabel"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: args => <Stack direction="row" align="center" spacing={2}>
      {statuses.map(status => <VersionedBadge key={status} {...args} status={status} />)}
    </Stack>
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'live',
    children: 'Published'
  }
}`,...s.parameters?.docs?.source}}};export{s as OwnLabel,e as Statuses,h as __namedExportsOrder,f as default};
