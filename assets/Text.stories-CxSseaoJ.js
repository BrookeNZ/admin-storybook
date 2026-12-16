import{j as a}from"./jsx-runtime-u17CrQMm.js";import{S as s}from"./Stack-CsRQMg7M.js";import{T as m}from"./Text-DrCnfOFi.js";import"./classNames-CN4lTu6a.js";const T={title:"Text",component:m,tags:["autodocs"],parameters:{docs:{description:{component:"Body text. Without props it renders as a bare paragraph does: the size, weight and colour of the text round it, and no margin. A parent such as `Stack` spaces the paragraphs."}}},args:{children:"The page was last published on 1 November 2026."}},h=["xs","sm","md","lg"],l=["normal","medium","bold"],g=["muted","meta","accent","danger"],t={},n={render:e=>a.jsx(s,{spacing:2,children:h.map(r=>a.jsxs(m,{...e,size:r,children:["Size ",r,": ",e.children]},r))})},o={render:e=>a.jsx(s,{spacing:2,children:l.map(r=>a.jsxs(m,{...e,weight:r,children:["Weight ",r,": ",e.children]},r))})},c={render:e=>a.jsx(s,{spacing:2,children:g.map(r=>a.jsxs(m,{...e,tone:r,children:["Tone ",r,": ",e.children]},r))})},i={args:{truncate:!0,children:"The page was last published on 1 November 2026, and its draft has changes to the summary, the hero image and the related links."},decorators:e=>a.jsx(s,{width:"sm",children:a.jsx(e,{})})},d={args:{wrap:"anywhere",children:"https://example.com/assets/Uploads/a-very-long-file-name-without-any-spaces-at-all-2026-11-01.pdf"},decorators:e=>a.jsx(s,{width:"sm",children:a.jsx(e,{})})},p={args:{wrap:"pre-line",children:`The title is required
The URL segment is already in use`}},y=["Default","Sizes","Weights","Tones","Truncate","WrapAnywhere","WrapPreLine"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: args => <Stack spacing={2}>
      {sizes.map(size => <Text key={size} {...args} size={size}>
          Size {size}: {args.children}
        </Text>)}
    </Stack>
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: args => <Stack spacing={2}>
      {weights.map(weight => <Text key={weight} {...args} weight={weight}>
          Weight {weight}: {args.children}
        </Text>)}
    </Stack>
}`,...o.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: args => <Stack spacing={2}>
      {tones.map(tone => <Text key={tone} {...args} tone={tone}>
          Tone {tone}: {args.children}
        </Text>)}
    </Stack>
}`,...c.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    truncate: true,
    children: 'The page was last published on 1 November 2026, and its draft has changes to the summary, the hero image and the related links.'
  },
  decorators: Story => <Stack width="sm">
      <Story />
    </Stack>
}`,...i.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    wrap: 'anywhere',
    children: 'https://example.com/assets/Uploads/a-very-long-file-name-without-any-spaces-at-all-2026-11-01.pdf'
  },
  decorators: Story => <Stack width="sm">
      <Story />
    </Stack>
}`,...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    wrap: 'pre-line',
    children: 'The title is required\\nThe URL segment is already in use'
  }
}`,...p.parameters?.docs?.source}}};export{t as Default,n as Sizes,c as Tones,i as Truncate,o as Weights,d as WrapAnywhere,p as WrapPreLine,y as __namedExportsOrder,T as default};
