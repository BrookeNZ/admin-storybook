import{j as r}from"./jsx-runtime-u17CrQMm.js";import{S as d}from"./Stack-CsRQMg7M.js";import{T as g}from"./Text-DrCnfOFi.js";import{B as i}from"./Badge-BDEcipIs.js";import"./classNames-CN4lTu6a.js";import"./VisuallyHidden-BOOSNEOQ.js";const m=["modified","info","success","warning","danger","archived"],S={title:"Badge",component:i,tags:["autodocs"],parameters:{docs:{description:{component:"The default `modified` tone is the site tree tag. The `info`, `success`, `warning` and `danger` tones are the legacy badge statuses drawn as the site tree tag is, the tone's colour on a pale tint of it. `archived` is the legacy archived badge in muted grey."}}},args:{children:"Draft"}},s={},t={render:a=>r.jsx(d,{direction:"row",align:"center",spacing:2,children:m.map(e=>r.jsx(i,{...a,tone:e,children:e},e))})},n={args:{variant:"status"},render:a=>r.jsx(d,{direction:"row",align:"center",spacing:2,children:m.map(e=>r.jsx(i,{...a,tone:e,children:e},e))})},o={render:a=>r.jsxs(g,{children:["About us ",r.jsx(i,{...a})]})},c={args:{children:"Removed from the live site"}},T=["Default","Tones","Status","InText","LongText"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <Stack direction="row" align="center" spacing={2}>
      {tones.map(tone => <Badge key={tone} {...args} tone={tone}>
          {tone}
        </Badge>)}
    </Stack>
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'status'
  },
  render: args => <Stack direction="row" align="center" spacing={2}>
      {tones.map(tone => <Badge key={tone} {...args} tone={tone}>
          {tone}
        </Badge>)}
    </Stack>
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: args => <Text>
      About us <Badge {...args} />
    </Text>
}`,...o.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Removed from the live site'
  }
}`,...c.parameters?.docs?.source}}};export{s as Default,o as InText,c as LongText,n as Status,t as Tones,T as __namedExportsOrder,S as default};
