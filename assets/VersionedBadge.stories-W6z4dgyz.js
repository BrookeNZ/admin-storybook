import{j as t}from"./jsx-runtime-u17CrQMm.js";import{S as d}from"./Stack-O704Rvb4.js";import{V as n}from"./VersionedBadge-Ddgg2ZjE.js";import"./classNames-CN4lTu6a.js";import"./Badge-DDBr7O0G.js";import"./i18n-gcXbswCU.js";const i=["draft","modified","live","archived"],h={title:"VersionedBadge",component:n,tags:["autodocs"],parameters:{docs:{description:{component:"Draft and modified take the site tree tag; live and archived follow the legacy VersionedBadge."}}},args:{status:"draft"}},e={},r={render:o=>t.jsx(d,{direction:"row",align:"center",spacing:2,children:i.map(c=>t.jsx(n,{...o,status:c},c))})},s={args:{status:"live",children:"Published"}},a={render:o=>t.jsxs("p",{children:["About us ",t.jsx(n,{...o})]})},x=["Default","Statuses","OwnLabel","InText"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"{}",...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: args => <Stack direction="row" align="center" spacing={2}>
      {statuses.map(status => <VersionedBadge key={status} {...args} status={status} />)}
    </Stack>
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'live',
    children: 'Published'
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: args => <p>
      About us <VersionedBadge {...args} />
    </p>
}`,...a.parameters?.docs?.source}}};export{e as Default,a as InText,s as OwnLabel,r as Statuses,x as __namedExportsOrder,h as default};
