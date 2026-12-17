import{w as P,F as f,a as d}from"./chrome-CUU_oMC5.js";import"./jsx-runtime-u17CrQMm.js";import"./iframe-DttwC-UU.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CLHolxqx.js";import"./index-xlO9x2kp.js";import"./index-D_ka9Hme.js";import"./linkContext-A2A3d-RT.js";import"./i18n-gcXbswCU.js";import"./ReloginDialog-BaVtUSgZ.js";import"./relogin-BmkD8zsl.js";import"./Dialog-Dj596jN1.js";import"./Alert-DoUmv9Sd.js";import"./NoticeShell-LiXvQONe.js";import"./IconButton-Cb_w2dgu.js";import"./ButtonBase-BG_A8ldD.js";import"./children-PqTsRWE8.js";import"./classNames-CN4lTu6a.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./icons-B-MB8jhI.js";import"./Icon-CexA2mI7.js";import"./iconSizeContext-BuR99xQB.js";import"./focusable-A9QzpVbx.js";import"./Heading-33s2IbqJ.js";import"./Stack-CsRQMg7M.js";import"./fieldLayoutContext-DAHDVJin.js";import"./tabStripRuleContext-7OfBDBJa.js";import"./formSchema-xAptfZno.js";import"./fieldProps-DyLbL8hW.js";import"./Toast-c8Oe2saY.js";import"./useMergedRef-CPIhMyKO.js";import"./LiteralField-tmXeoh12.js";import"./alertClasses-ACnMi_3E.js";import"./Literal-CHxSWT6q.js";import"./FieldHolderParts-DNxcW067.js";import"./actionIcons-CmygfBfa.js";import"./Button-skf6KGAv.js";import"./IconLabel-gM4A6eQb.js";import"./Tag-Bn5QvTgN.js";import"./TabStrip-BSkdEfqq.js";import"./InvalidMark-BSK4LANo.js";import"./Text-DrCnfOFi.js";import"./Link-CaJpVHdV.js";import"./CollapseButton-DZ8vDGTK.js";import"./useLoadingDelay-Cl4lYeHG.js";import"./StatusMessage-D6vnG0qi.js";import"./FormMessages-Dvqw67G3.js";import"./Group-ChO4wEfW.js";import"./ChoiceMenu-CaQxG_cp.js";import"./Popover-BNspI00w.js";import"./SearchField-D-q73R60.js";import"./AnchoredLayer-Q7oerUGa.js";import"./Toolbar-McXa1XMa.js";import"./SessionEndedMessage-D08NsGx8.js";import"./Skeleton-C7gCsTfv.js";import"./ConfirmDialog-DasivV_o.js";import"./ErrorText-Df6ODFER.js";import"./HtmlReadonlyField-CslT0Px2.js";import"./FieldHolder-rZWvDZX7.js";import"./Tip-DcSM75h-.js";import"./ServerHtmlField-BX3fGYHk.js";import"./ChromeFormAction-b-PXBzWd.js";import"./describedBy-C2HmAjFO.js";import"./ReadonlyText-ChMqREtX.js";import"./MoneyField-DuwnFgNr.js";import"./plainControl-Dgog9as3.js";import"./UnsavedChangesIndicator-CrSHBmwi.js";import"./TabItem-BYoTlm-X.js";import"./Textarea-CdW-swxJ.js";import"./TextInput-1I2xxCMA.js";import"./NumberField-BkIY2gve.js";import"./HiddenField-DOrUjJkf.js";import"./DateField-GtZojnlU.js";import"./TimeField-Dgzhv3YI.js";import"./DatetimeField-D0fz-ij4.js";import"./CheckboxField-BxacB04K.js";import"./Checkbox-Do1gfYqf.js";import"./SingleSelectField-CZuiaf_k.js";import"./Select-Dws_TreI.js";import"./OptionsetField-CFsvIa4p.js";import"./RadioGroup-KL0d2srp.js";import"./ChoiceGroup-Dj94VaGU.js";import"./CheckboxSetField-B4s4FDeZ.js";import"./CheckboxGroup-Bu1Llt-O.js";import"./PermissionCheckboxSetField-CQjfFsH0.js";import"./ListboxField-C7UlL8tl.js";import"./Combobox-DCslIIzU.js";import"./ReadonlyField-5zG9nQwz.js";import"./LookupField-D28ooT1I.js";import"./HeaderField-DD08cwkK.js";import"./LabelField-cFbbMlzC.js";import"./StandaloneLabel-1yGuTKCm.js";import"./CompositeField-DdzI70f1.js";import"./FieldGroup-B1rS_Vht.js";import"./ToggleCompositeField-DYbbUWZe.js";import"./Disclosure-mZHSHIPt.js";import"./Tabs-CSZYje3O.js";import"./MenuField-CX1vZ7Pi.js";import"./DataTable-sh_w9VQc.js";import"./Card-ZaqZUaeL.js";import"./Pagination-H4QPvOHI.js";import"./TagList-B_5SWB4d.js";import"./Badge-BDEcipIs.js";import"./UnsavedChangesDialog-mbXdf1if.js";/* empty css               */const c="admin/security/users/EditForm/field/users/item/1",w=`${c}/ItemEditForm/field/Password/strength`,o=(r,t,p="")=>({key:r,id:`Form_ItemEditForm_Password_${r}`,holderId:`Form_ItemEditForm_Password_${r}_Holder`,name:`Password[${r}]`,title:t,rightTitle:p,autocomplete:"off"});function n({showOnClick:r,currentPassword:t=!1,open:p=!1,message:h}){const l=[...t?[o("_CurrentPassword","Current Password")]:[],r?o("_Password","New Password"):o("_Password","Password","If this is left blank then a random password will be automatically generated."),o("_ConfirmPassword","Confirm Password")],u=Object.fromEntries(l.map(F=>[F.key,""]));return r&&(u._PasswordFieldVisible=p?"1":""),{id:`${c}/schema/`,schema:{name:"ItemEditForm",id:"Form_ItemEditForm",action:`${c}/ItemEditForm/`,method:"POST",attributes:{},data:[],fields:[{name:"Password",id:"Form_ItemEditForm_Password",type:"text",schemaType:"Custom",component:"SilverStripe\\Forms\\ConfirmedPasswordField",componentCandidates:["SilverStripe\\Forms\\ConfirmedPasswordField","SilverStripe\\Forms\\FormField"],holderId:"Form_ItemEditForm_Password_Holder",title:null,source:null,extraClass:"confirmedpassword",description:null,rightTitle:null,leftTitle:null,readOnly:!1,disabled:!1,customValidationMessage:"",validation:r?{required:!0}:[],attributes:{},autoFocus:!1,data:{inputs:l,showOnClick:r,showOnClickTitle:"Change Password",minStrength:3,strengthUrl:w}}],actions:[]},state:{id:"ItemEditForm",fields:[{name:"Password",id:"Form_ItemEditForm_Password",value:u,message:h??null,data:[]}],messages:[]},errors:[]}}const _={strength:1,message:"Password strength: Weak",tooLow:"The password strength is too low. Please use a stronger password."},e="admin/security/users/EditForm/field/users/item/1/schema",Pt={title:"Chrome/Fields/ConfirmedPasswordField",component:f,decorators:[P],parameters:{chrome:{path:"/security/users/EditForm/field/users/item/1/edit",responses:{[e]:{body:n({showOnClick:!0})},[w]:{body:_}}},docs:{description:{component:"The framework's ConfirmedPasswordField on a member's edit form: a new password and its confirmation, behind a Change Password button for a saved member, with the current password first on the member's own profile. A new member's form shows the inputs at once and sets a random password when they are left empty."}}},args:{schemaUrl:e,headless:!0}},s={},m={parameters:{chrome:{responses:{[e]:{body:n({showOnClick:!0,currentPassword:!0})}}}},play:async({canvasElement:r})=>{(await d(()=>r.querySelector("button[aria-expanded]"),"the Change Password button")).click()}},a={parameters:{chrome:{responses:{[e]:{body:n({showOnClick:!1})}}}},play:async({canvasElement:r})=>{const t=await d(()=>r.querySelector("#Form_ItemEditForm_Password__Password"),"the password input");Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set?.call(t,"secret"),t.dispatchEvent(new Event("input",{bubbles:!0})),await d(()=>r.querySelector("#Form_ItemEditForm_Password__Password_strength")?.textContent?!0:null,"the strength message")}},i={parameters:{chrome:{responses:{[e]:{body:n({showOnClick:!0,open:!0,message:{value:"Passwords don't match",type:"validation"}})}}}}},ft=["ChangePassword","MyProfile","NewMember","PasswordsDontMatch"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: {
    chrome: {
      responses: {
        [schemaUrl]: {
          body: passwordForm({
            showOnClick: true,
            currentPassword: true
          })
        }
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    (await waitFor(() => canvasElement.querySelector<HTMLButtonElement>('button[aria-expanded]'), 'the Change Password button')).click();
  }
}`,...m.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  parameters: {
    chrome: {
      responses: {
        [schemaUrl]: {
          body: passwordForm({
            showOnClick: false
          })
        }
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const input = await waitFor(() => canvasElement.querySelector<HTMLInputElement>('#Form_ItemEditForm_Password__Password'), 'the password input');
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(input, 'secret');
    input.dispatchEvent(new Event('input', {
      bubbles: true
    }));
    await waitFor(() => canvasElement.querySelector('#Form_ItemEditForm_Password__Password_strength')?.textContent ? true : null, 'the strength message');
  }
}`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    chrome: {
      responses: {
        [schemaUrl]: {
          body: passwordForm({
            showOnClick: true,
            open: true,
            message: {
              value: "Passwords don't match",
              type: 'validation'
            }
          })
        }
      }
    }
  }
}`,...i.parameters?.docs?.source}}};export{s as ChangePassword,m as MyProfile,a as NewMember,i as PasswordsDontMatch,ft as __namedExportsOrder,Pt as default};
