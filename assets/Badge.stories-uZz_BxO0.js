import{j as t}from"./jsx-runtime-u17CrQMm.js";import{S as i}from"./Stack-O704Rvb4.js";import{B as c}from"./Badge-DDBr7O0G.js";import"./classNames-CN4lTu6a.js";const d=["modified","info","success","warning","danger","archived"],l={title:"Badge",component:c,tags:["autodocs"],parameters:{docs:{description:{component:"The default `modified` tone is the site tree tag. The `info`, `success`, `warning` and `danger` tones are the legacy badge statuses drawn as the site tree tag is, the tone's colour on a pale tint of it. `archived` is the legacy archived badge in muted grey."}}},args:{children:"Draft"}},e={},r={render:o=>t.jsx(i,{direction:"row",align:"center",spacing:2,children:d.map(n=>t.jsx(c,{...o,tone:n,children:n},n))})},s={render:o=>t.jsxs("p",{children:["About us ",t.jsx(c,{...o})]})},a={args:{children:"Removed from the live site"}},h=["Default","Tones","InText","LongText"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"{}",...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: args => <Stack direction="row" align="center" spacing={2}>
      {tones.map(tone => <Badge key={tone} {...args} tone={tone}>
          {tone}
        </Badge>)}
    </Stack>
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: args => <p>
      About us <Badge {...args} />
    </p>
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Removed from the live site'
  }
}`,...a.parameters?.docs?.source}}};export{e as Default,s as InText,a as LongText,r as Tones,h as __namedExportsOrder,l as default};
