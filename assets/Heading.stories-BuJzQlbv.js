import{j as s}from"./jsx-runtime-u17CrQMm.js";import{S as d}from"./Stack-CsRQMg7M.js";import{H as g}from"./Heading-33s2IbqJ.js";import"./classNames-CN4lTu6a.js";const x={title:"Heading",component:g,tags:["autodocs"],parameters:{docs:{description:{component:"A heading with no inset or margin. `level` is clamped to 1 to 6. A heading in a form, level with the fields, is `FormHeading`."}}},args:{id:"SettingsHeader",level:2,children:"Visibility"}},m=["md","lg","lg-xl","xl","xxl"],h=["normal","medium","bold"],r={},t={args:{level:3,children:"Who can edit this page?"}},i={args:{children:"Search engine metadata, social sharing images and the extra tags this page adds to its head"}},n={render:e=>s.jsx(d,{spacing:3,children:m.map(a=>s.jsxs(g,{...e,size:a,children:["Size ",a,": ",e.children]},a))})},o={render:e=>s.jsx(d,{spacing:3,children:h.map(a=>s.jsxs(g,{...e,size:"lg",weight:a,children:["Weight ",a,": ",e.children]},a))})},c={args:{size:"lg",truncate:!0,children:"Search engine metadata, social sharing images and the extra tags this page adds to its head"},decorators:e=>s.jsx(d,{width:"sm",children:s.jsx(e,{})})},z=["Default","Level3","LongText","Sizes","Weights","Truncate"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    level: 3,
    children: 'Who can edit this page?'
  }
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Search engine metadata, social sharing images and the extra tags this page adds to its head'
  }
}`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: args => <Stack spacing={3}>
      {sizes.map(size => <Heading key={size} {...args} size={size}>
          Size {size}: {args.children}
        </Heading>)}
    </Stack>
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: args => <Stack spacing={3}>
      {weights.map(weight => <Heading key={weight} {...args} size="lg" weight={weight}>
          Weight {weight}: {args.children}
        </Heading>)}
    </Stack>
}`,...o.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    truncate: true,
    children: 'Search engine metadata, social sharing images and the extra tags this page adds to its head'
  },
  decorators: Story => <Stack width="sm">
      <Story />
    </Stack>
}`,...c.parameters?.docs?.source}}};export{r as Default,t as Level3,i as LongText,n as Sizes,c as Truncate,o as Weights,z as __namedExportsOrder,x as default};
