import{w as P,F as f,a as d}from"./chrome-S--DKb5-.js";import"./jsx-runtime-u17CrQMm.js";import"./iframe-Bv7oeH7y.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DU4edMo8.js";import"./index-IBAMV9e5.js";import"./index-wN9iwnVt.js";import"./linkContext-BFPddLzg.js";import"./i18n-gcXbswCU.js";import"./ReloginDialog-BjD_AmPD.js";import"./relogin-BmkD8zsl.js";import"./Dialog-Byt-WXj_.js";import"./Alert-z0IWrGxb.js";import"./NoticeShell-FQcRfId9.js";import"./IconButton-CHk2k8N2.js";import"./ButtonBase-DbspBz-y.js";import"./children-DQhJ7wpc.js";import"./classNames-CN4lTu6a.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./icons-BiFyY8KX.js";import"./Icon-6TeTkeb-.js";import"./iconSizeContext-VsZGM_cU.js";import"./focusable-A9QzpVbx.js";import"./Heading-33s2IbqJ.js";import"./Stack-CsRQMg7M.js";import"./fieldLayoutContext-BBKhhnUz.js";import"./tabStripRuleContext-KvgOWLDZ.js";import"./formSchema-KvSQrg4n.js";import"./fieldProps-ChYhALkl.js";import"./Toast-C4io3LSE.js";import"./useMergedRef-BlCVbb33.js";import"./LiteralField-Ajnh_DUP.js";import"./Literal-BYfcLRCq.js";import"./FieldHolderParts-C-CmIEvP.js";import"./actionIcons-d9Wd7fe4.js";import"./Button-CbTCdts7.js";import"./IconLabel-gM4A6eQb.js";import"./Link-CvrPQqmT.js";import"./Tag-Dg57dC5C.js";import"./TabStrip-CzV4-E7z.js";import"./Text-DrCnfOFi.js";import"./CollapseButton-BgoBV4uC.js";import"./useLoadingDelay-BQ6DdXvN.js";import"./StatusMessage-Cuqhf2Ri.js";import"./FormMessages-DVl46KEA.js";import"./Group-CWcEbdzH.js";import"./ChoiceMenu-CAaQbG_6.js";import"./Popover-DtVf0UuB.js";import"./SearchField-vi8BseNf.js";import"./AnchoredLayer-6FJVHbS0.js";import"./Toolbar-B3KlUtGe.js";import"./SessionEndedMessage-CLcPJ21Z.js";import"./Skeleton-C7gCsTfv.js";import"./ConfirmDialog-Deo-84vv.js";import"./ErrorText-C1kFiAgr.js";import"./HtmlReadonlyField-BgH-l-YM.js";import"./FieldHolder-BAIccFL0.js";import"./Tip-D0LzvzIX.js";import"./ServerHtmlField-C9hY68FO.js";import"./ChromeFormAction-KwhFX7ds.js";import"./describedBy-C2HmAjFO.js";import"./ReadonlyText-DE8aVL_a.js";import"./MoneyField-C5fkhUC6.js";import"./plainControl-Dgog9as3.js";import"./UnsavedChangesIndicator-CkcpzzoT.js";import"./TabItem-CGSlqa2h.js";import"./Textarea-UfF6e7NO.js";import"./TextInput-ibR_00l6.js";import"./NumberField-DNZlRk35.js";import"./HiddenField-Lj7Gyqbr.js";import"./DateField-fjEXo6Cf.js";import"./TimeField-D-f1LGPP.js";import"./DatetimeField-CE2siXXQ.js";import"./CheckboxField-D909kxYt.js";import"./Checkbox-DSJxByT2.js";import"./SingleSelectField-DeRGlbvb.js";import"./Select-DYI2VFpG.js";import"./OptionsetField-CKJ0Mmjv.js";import"./RadioGroup-CkLQchz7.js";import"./ChoiceGroup-ZveSviQW.js";import"./CheckboxSetField-Cg0-voKe.js";import"./CheckboxGroup-DpDstR7c.js";import"./PermissionCheckboxSetField-CbKrZYSh.js";import"./ListboxField-BZczo1QD.js";import"./Combobox-mlv6ue2U.js";import"./ReadonlyField-SBtViE0Y.js";import"./LookupField-CneiIDb_.js";import"./HeaderField-C2FLRL9S.js";import"./LabelField-JgDGtjbr.js";import"./StandaloneLabel-D_z17y0x.js";import"./CompositeField-Be_N3bFe.js";import"./FieldGroup-sS2Gb3XJ.js";import"./ToggleCompositeField-VWPkuHzw.js";import"./Disclosure-DXBB3Y6S.js";import"./Tabs-CeTftb81.js";import"./MenuField-C1KO8Abt.js";import"./DataTable-0oeLGuCz.js";import"./Card-Bv4ZJpoj.js";import"./Pagination-CUmGKBnM.js";import"./TagList-DMKWNot_.js";import"./Badge-BDEcipIs.js";import"./UnsavedChangesDialog-DUZouAWU.js";/* empty css               */const c="admin/security/users/EditForm/field/users/item/1",w=`${c}/ItemEditForm/field/Password/strength`,o=(r,t,p="")=>({key:r,id:`Form_ItemEditForm_Password_${r}`,holderId:`Form_ItemEditForm_Password_${r}_Holder`,name:`Password[${r}]`,title:t,rightTitle:p,autocomplete:"off"});function n({showOnClick:r,currentPassword:t=!1,open:p=!1,message:h}){const l=[...t?[o("_CurrentPassword","Current Password")]:[],r?o("_Password","New Password"):o("_Password","Password","If this is left blank then a random password will be automatically generated."),o("_ConfirmPassword","Confirm Password")],u=Object.fromEntries(l.map(F=>[F.key,""]));return r&&(u._PasswordFieldVisible=p?"1":""),{id:`${c}/schema/`,schema:{name:"ItemEditForm",id:"Form_ItemEditForm",action:`${c}/ItemEditForm/`,method:"POST",attributes:{},data:[],fields:[{name:"Password",id:"Form_ItemEditForm_Password",type:"text",schemaType:"Custom",component:"SilverStripe\\Forms\\ConfirmedPasswordField",componentCandidates:["SilverStripe\\Forms\\ConfirmedPasswordField","SilverStripe\\Forms\\FormField"],holderId:"Form_ItemEditForm_Password_Holder",title:null,source:null,extraClass:"confirmedpassword",description:null,rightTitle:null,leftTitle:null,readOnly:!1,disabled:!1,customValidationMessage:"",validation:r?{required:!0}:[],attributes:{},autoFocus:!1,data:{inputs:l,showOnClick:r,showOnClickTitle:"Change Password",minStrength:3,strengthUrl:w}}],actions:[]},state:{id:"ItemEditForm",fields:[{name:"Password",id:"Form_ItemEditForm_Password",value:u,message:h??null,data:[]}],messages:[]},errors:[]}}const _={strength:1,message:"Password strength: Weak",tooLow:"The password strength is too low. Please use a stronger password."},e="admin/security/users/EditForm/field/users/item/1/schema",ht={title:"Chrome/Fields/ConfirmedPasswordField",component:f,decorators:[P],parameters:{chrome:{path:"/security/users/EditForm/field/users/item/1/edit",responses:{[e]:{body:n({showOnClick:!0})},[w]:{body:_}}},docs:{description:{component:"The framework's ConfirmedPasswordField on a member's edit form: a new password and its confirmation, behind a Change Password button for a saved member, with the current password first on the member's own profile. A new member's form shows the inputs at once and sets a random password when they are left empty."}}},args:{schemaUrl:e,headless:!0}},s={},m={parameters:{chrome:{responses:{[e]:{body:n({showOnClick:!0,currentPassword:!0})}}}},play:async({canvasElement:r})=>{(await d(()=>r.querySelector("button[aria-expanded]"),"the Change Password button")).click()}},a={parameters:{chrome:{responses:{[e]:{body:n({showOnClick:!1})}}}},play:async({canvasElement:r})=>{const t=await d(()=>r.querySelector("#Form_ItemEditForm_Password__Password"),"the password input");Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set?.call(t,"secret"),t.dispatchEvent(new Event("input",{bubbles:!0})),await d(()=>r.querySelector("#Form_ItemEditForm_Password__Password_strength")?.textContent?!0:null,"the strength message")}},i={parameters:{chrome:{responses:{[e]:{body:n({showOnClick:!0,open:!0,message:{value:"Passwords don't match",type:"validation"}})}}}}},Ft=["ChangePassword","MyProfile","NewMember","PasswordsDontMatch"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source}}};export{s as ChangePassword,m as MyProfile,a as NewMember,i as PasswordsDontMatch,Ft as __namedExportsOrder,ht as default};
