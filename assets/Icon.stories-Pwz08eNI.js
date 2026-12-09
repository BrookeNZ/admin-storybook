import{j as e}from"./jsx-runtime-u17CrQMm.js";import{S as r}from"./Stack-O704Rvb4.js";import{i as m,n as u,H as h,d as S,o as x,p as j,q as I}from"./icons-DOjFVvtC.js";import"./classNames-CN4lTu6a.js";import"./iframe-Bp4XEeWu.js";import"./preload-helper-PPVm8Dsz.js";import"./iconSizeContext-dDnTHWTD.js";const{PageImageIcon:y,...w}=I,k=Object.entries(w).sort(([s],[a])=>s.localeCompare(a)),E={title:"Icon",tags:["autodocs"],parameters:{docs:{description:{component:"Every icon the package exports, by export name. PageStatuses shows the page and home icons with their status dots, and PageImageIcon, the image a page type supplies, with the same dots."}}},args:{size:"md"},argTypes:{size:{control:"inline-radio",options:m}}},g=s=>e.jsx(r,{as:"ul",direction:"row",spacing:5,children:k.map(([a,l])=>e.jsxs(r,{as:"li",align:"center",spacing:1,children:[e.jsx(l,{...s}),e.jsx("code",{children:a})]},a))}),n={render:s=>e.jsx(g,{...s})},o={args:{size:"sm"},render:s=>e.jsx(g,{...s})},t={render:s=>e.jsx(r,{as:"ul",direction:"row",spacing:5,children:m.map(a=>e.jsxs(r,{as:"li",align:"center",spacing:1,children:[e.jsx(j,{...s,size:a}),e.jsx("code",{children:a})]},a))})},c={args:{"aria-label":"Help"},render:s=>e.jsx(h,{...s})},i={render:s=>e.jsx(u,{viewBox:"0 0 12 12",...s,children:e.jsx("path",{d:"M6 10.66 1 2h10z"})})},z=[void 0,"modified","draft","archived"],v="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><rect width="16" height="16" rx="3" fill="#0049a3"/></svg>'),P=[["PageTypeIcon",S],["HomeIcon",x],["PageImageIcon",s=>e.jsx(y,{...s,src:v})]],p={render:s=>e.jsx(r,{spacing:3,children:P.map(([a,l])=>e.jsx(r,{as:"ul",direction:"row",spacing:5,children:z.map(d=>e.jsxs(r,{as:"li",align:"center",spacing:1,children:[e.jsx(l,{...s,status:d}),e.jsx("code",{children:`${a} ${d??"no status"}`})]},d??"none"))},a))})},T=["All","AllSmall","Sizes","Labelled","Frame","PageStatuses"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: args => <Gallery {...args} />
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm'
  },
  render: args => <Gallery {...args} />
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <Stack as="ul" direction="row" spacing={5}>
      {iconSizes.map(size => <Stack as="li" key={size} align="center" spacing={1}>
          <iconSet.SettingsIcon {...args} size={size} />
          <code>{size}</code>
        </Stack>)}
    </Stack>
}`,...t.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Help'
  },
  render: args => <iconSet.HelpIcon {...args} />
}`,...c.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: args => <Icon viewBox="0 0 12 12" {...args}>
      <path d="M6 10.66 1 2h10z" />
    </Icon>
}`,...i.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: args => <Stack spacing={3}>
      {statusGlyphs.map(([name, Glyph]) => <Stack as="ul" key={name} direction="row" spacing={5}>
          {pageStatuses.map(status => <Stack as="li" key={status ?? 'none'} align="center" spacing={1}>
              <Glyph {...args} status={status} />
              <code>{\`\${name} \${status ?? 'no status'}\`}</code>
            </Stack>)}
        </Stack>)}
    </Stack>
}`,...p.parameters?.docs?.source}}};export{n as All,o as AllSmall,i as Frame,c as Labelled,p as PageStatuses,t as Sizes,T as __namedExportsOrder,E as default};
