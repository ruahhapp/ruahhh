gdjs.Escenario_32menu_32rosarioCode = {};
gdjs.Escenario_32menu_32rosarioCode.localVariables = [];
gdjs.Escenario_32menu_32rosarioCode.idToCallbackMap = new Map();
gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1= [];
gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2= [];
gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects3= [];
gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1= [];
gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2= [];
gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects3= [];
gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1= [];
gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2= [];
gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects3= [];
gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1= [];
gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2= [];
gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects3= [];
gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1= [];
gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2= [];
gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects3= [];
gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1= [];
gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2= [];
gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects3= [];
gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1= [];
gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2= [];
gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects3= [];
gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1= [];
gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2= [];
gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects3= [];
gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1= [];
gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2= [];
gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects3= [];
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1= [];
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2= [];
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects3= [];
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1= [];
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2= [];
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects3= [];
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1= [];
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2= [];
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects3= [];
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1= [];
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2= [];
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects3= [];
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1= [];
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2= [];
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects3= [];
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1= [];
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2= [];
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects3= [];
gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1= [];
gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2= [];
gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects3= [];
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1= [];
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2= [];
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects3= [];
gdjs.Escenario_32menu_32rosarioCode.GDcancioneroObjects1= [];
gdjs.Escenario_32menu_32rosarioCode.GDcancioneroObjects2= [];
gdjs.Escenario_32menu_32rosarioCode.GDcancioneroObjects3= [];
gdjs.Escenario_32menu_32rosarioCode.GDcanta_9595tu_9595feObjects1= [];
gdjs.Escenario_32menu_32rosarioCode.GDcanta_9595tu_9595feObjects2= [];
gdjs.Escenario_32menu_32rosarioCode.GDcanta_9595tu_9595feObjects3= [];


gdjs.Escenario_32menu_32rosarioCode.userFunc0x2e67908 = function GDJSInlineCode(runtimeScene, objects) {
"use strict";
  const gv = runtimeScene.getGame().getVariables();
  const ct = gv.get('ColorTema').getAsString();
  const p = ct.split(';').map(Number);
  const lum = 0.299 * (p[0] || 0) + 0.587 * (p[1] || 0) + 0.114 * (p[2] || 0);
  const mix = (c) => Math.round((c || 0) * 0.5 + lum * 0.5);
  const mid = [mix(p[0]), mix(p[1]), mix(p[2])];
  const dark = mid.map(v => Math.round(v * 0.55 + 35));
  const light = mid.map(v => Math.round(v * 0.15 + 210));
  const cols = { CustomOscuro: dark, CustomMedio: mid, CustomClaro: light };
  for (const o of objects) {
    let fx = null;
    try { fx = o.getRendererEffects(); } catch (e) { continue; }
    if (!fx) continue;
    for (const n of ['CustomOscuro', 'CustomMedio', 'CustomClaro']) {
      const f = fx[n];
      if (!f || !f.pixiFilter || !f.pixiFilter.uniforms || !f.pixiFilter.uniforms.newColor) continue;
      const u = f.pixiFilter.uniforms.newColor;
      u[0] = cols[n][0] / 255; u[1] = cols[n][1] / 255; u[2] = cols[n][2] / 255;
    }
  }
};
gdjs.Escenario_32menu_32rosarioCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("FONDO"), gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite6"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite7"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite8"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1);
gdjs.copyArray(runtimeScene.getObjects("abajo"), gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1);
gdjs.copyArray(runtimeScene.getObjects("boton_gozoso"), gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1);
gdjs.copyArray(runtimeScene.getObjects("botón_doloroso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1);
gdjs.copyArray(runtimeScene.getObjects("botón_glosioso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1);
gdjs.copyArray(runtimeScene.getObjects("botón_luminoso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1);
gdjs.copyArray(runtimeScene.getObjects("fondo_Rosario_menu_"), gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1);
gdjs.copyArray(runtimeScene.getObjects("volver"), gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1);
gdjs.copyArray(runtimeScene.getObjects("volver_a_inicio"), gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1);

const objects = [];
objects.push.apply(objects,gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1);
objects.push.apply(objects,gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1);
objects.push.apply(objects,gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1);
objects.push.apply(objects,gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1);
objects.push.apply(objects,gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1);
objects.push.apply(objects,gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1);
objects.push.apply(objects,gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1);
objects.push.apply(objects,gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1);
objects.push.apply(objects,gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1);
objects.push.apply(objects,gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1);
objects.push.apply(objects,gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1);
objects.push.apply(objects,gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1);
objects.push.apply(objects,gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1);
objects.push.apply(objects,gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1);
objects.push.apply(objects,gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1);
objects.push.apply(objects,gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1);
objects.push.apply(objects,gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1);
gdjs.Escenario_32menu_32rosarioCode.userFunc0x2e67908(runtimeScene, objects);

}


};gdjs.Escenario_32menu_32rosarioCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(5).getAsString() == "azul");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("FONDO"), gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2);
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2);
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2);
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2);
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2);
gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2);
gdjs.copyArray(runtimeScene.getObjects("NewSprite6"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2);
gdjs.copyArray(runtimeScene.getObjects("NewSprite7"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2);
gdjs.copyArray(runtimeScene.getObjects("NewSprite8"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2);
gdjs.copyArray(runtimeScene.getObjects("abajo"), gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2);
gdjs.copyArray(runtimeScene.getObjects("boton_gozoso"), gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2);
gdjs.copyArray(runtimeScene.getObjects("botón_doloroso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2);
gdjs.copyArray(runtimeScene.getObjects("botón_glosioso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2);
gdjs.copyArray(runtimeScene.getObjects("botón_luminoso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2);
gdjs.copyArray(runtimeScene.getObjects("fondo_Rosario_menu_"), gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2);
gdjs.copyArray(runtimeScene.getObjects("volver"), gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2);
gdjs.copyArray(runtimeScene.getObjects("volver_a_inicio"), gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2);
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2[i].getBehavior("Effect").enableEffect("AzulMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2[i].getBehavior("Effect").enableEffect("AzulMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2[i].getBehavior("Effect").enableEffect("AzulMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2[i].getBehavior("Effect").enableEffect("AzulMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2[i].getBehavior("Effect").enableEffect("AzulMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2[i].getBehavior("Effect").enableEffect("AzulMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2[i].getBehavior("Effect").enableEffect("AzulMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2[i].getBehavior("Effect").enableEffect("AzulMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2[i].getBehavior("Effect").enableEffect("AzulMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2[i].getBehavior("Effect").enableEffect("AzulMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2[i].getBehavior("Effect").enableEffect("AzulMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2[i].getBehavior("Effect").enableEffect("AzulMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2[i].getBehavior("Effect").enableEffect("AzulMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2[i].getBehavior("Effect").enableEffect("AzulMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2[i].getBehavior("Effect").enableEffect("AzulMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2[i].getBehavior("Effect").enableEffect("AzulMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2[i].getBehavior("Effect").enableEffect("AzulMedio", true);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(5).getAsString() == "amarillo");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("FONDO"), gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2);
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2);
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2);
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2);
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2);
gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2);
gdjs.copyArray(runtimeScene.getObjects("NewSprite6"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2);
gdjs.copyArray(runtimeScene.getObjects("NewSprite7"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2);
gdjs.copyArray(runtimeScene.getObjects("NewSprite8"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2);
gdjs.copyArray(runtimeScene.getObjects("abajo"), gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2);
gdjs.copyArray(runtimeScene.getObjects("boton_gozoso"), gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2);
gdjs.copyArray(runtimeScene.getObjects("botón_doloroso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2);
gdjs.copyArray(runtimeScene.getObjects("botón_glosioso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2);
gdjs.copyArray(runtimeScene.getObjects("botón_luminoso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2);
gdjs.copyArray(runtimeScene.getObjects("fondo_Rosario_menu_"), gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2);
gdjs.copyArray(runtimeScene.getObjects("volver"), gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2);
gdjs.copyArray(runtimeScene.getObjects("volver_a_inicio"), gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2);
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", true);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(5).getAsString() == "rosa");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("FONDO"), gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2);
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2);
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2);
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2);
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2);
gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2);
gdjs.copyArray(runtimeScene.getObjects("NewSprite6"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2);
gdjs.copyArray(runtimeScene.getObjects("NewSprite7"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2);
gdjs.copyArray(runtimeScene.getObjects("NewSprite8"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2);
gdjs.copyArray(runtimeScene.getObjects("abajo"), gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2);
gdjs.copyArray(runtimeScene.getObjects("boton_gozoso"), gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2);
gdjs.copyArray(runtimeScene.getObjects("botón_doloroso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2);
gdjs.copyArray(runtimeScene.getObjects("botón_glosioso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2);
gdjs.copyArray(runtimeScene.getObjects("botón_luminoso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2);
gdjs.copyArray(runtimeScene.getObjects("fondo_Rosario_menu_"), gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2);
gdjs.copyArray(runtimeScene.getObjects("volver"), gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2);
gdjs.copyArray(runtimeScene.getObjects("volver_a_inicio"), gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2);
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2[i].getBehavior("Effect").enableEffect("RosaMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2[i].getBehavior("Effect").enableEffect("RosaMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2[i].getBehavior("Effect").enableEffect("RosaMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2[i].getBehavior("Effect").enableEffect("RosaMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2[i].getBehavior("Effect").enableEffect("RosaMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2[i].getBehavior("Effect").enableEffect("RosaMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2[i].getBehavior("Effect").enableEffect("RosaMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2[i].getBehavior("Effect").enableEffect("RosaMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2[i].getBehavior("Effect").enableEffect("RosaMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2[i].getBehavior("Effect").enableEffect("RosaMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2[i].getBehavior("Effect").enableEffect("RosaMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2[i].getBehavior("Effect").enableEffect("RosaMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2[i].getBehavior("Effect").enableEffect("RosaMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2[i].getBehavior("Effect").enableEffect("RosaMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2[i].getBehavior("Effect").enableEffect("RosaMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2[i].getBehavior("Effect").enableEffect("RosaMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2[i].getBehavior("Effect").enableEffect("RosaMedio", true);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(5).getAsString() == "verde");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("FONDO"), gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite6"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite7"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite8"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1);
gdjs.copyArray(runtimeScene.getObjects("abajo"), gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1);
gdjs.copyArray(runtimeScene.getObjects("boton_gozoso"), gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1);
gdjs.copyArray(runtimeScene.getObjects("botón_doloroso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1);
gdjs.copyArray(runtimeScene.getObjects("botón_glosioso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1);
gdjs.copyArray(runtimeScene.getObjects("botón_luminoso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1);
gdjs.copyArray(runtimeScene.getObjects("fondo_Rosario_menu_"), gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1);
gdjs.copyArray(runtimeScene.getObjects("volver"), gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1);
gdjs.copyArray(runtimeScene.getObjects("volver_a_inicio"), gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1);
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("AzulMedio", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("AmarilloMedio", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("RosaMedio", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("CustomOscuro", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("CustomMedio", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("CustomClaro", false);
}
}
}

}


};gdjs.Escenario_32menu_32rosarioCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (Math.abs(gdjs.evtTools.camera.getCameraZoom(runtimeScene, "", 0) - runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber()) > 0.0005);
}
if (isConditionTrue_0) {
{gdjs.evtTools.camera.setCameraZoom(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber(), "", 0);
}
}

}


};gdjs.Escenario_32menu_32rosarioCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(gdjs.evtTools.camera.getCameraY(runtimeScene, "", 0));
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() + (gdjs.evtTools.camera.getCameraZoom(runtimeScene, "", 0) - runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber()) * 0.35);
}

{ //Subevents
gdjs.Escenario_32menu_32rosarioCode.eventsList2(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.camera.getCameraZoom(runtimeScene, "", 0) < 1);
}
if (isConditionTrue_0) {
{gdjs.evtTools.camera.setCameraZoom(runtimeScene, 1, "", 0);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.camera.getCameraZoom(runtimeScene, "", 0) > 2);
}
if (isConditionTrue_0) {
{gdjs.evtTools.camera.setCameraZoom(runtimeScene, 2, "", 0);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(2);
}
}

}


{


let isConditionTrue_0 = false;
{
{gdjs.evtTools.camera.setCameraX(runtimeScene, gdjs.evtTools.common.clamp(gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0), runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() - 585 + 585 / gdjs.evtTools.camera.getCameraZoom(runtimeScene, "", 0), runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() + 585 - 585 / gdjs.evtTools.camera.getCameraZoom(runtimeScene, "", 0)), "", 0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.camera.getCameraZoom(runtimeScene, "", 0) > 1);
}
if (isConditionTrue_0) {
{gdjs.evtTools.camera.setCameraY(runtimeScene, gdjs.evtTools.common.clamp(gdjs.evtTools.camera.getCameraY(runtimeScene, "", 0), runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() - 1266 + 1266 / gdjs.evtTools.camera.getCameraZoom(runtimeScene, "", 0), runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() + 1266 - 1266 / gdjs.evtTools.camera.getCameraZoom(runtimeScene, "", 0)), "", 0);
}
}

}


{


let isConditionTrue_0 = false;
{
{gdjs.evtTools.camera.setCameraZoom(runtimeScene, gdjs.evtTools.camera.getCameraZoom(runtimeScene, "", 0), "Otra", 0);
}
{gdjs.evtTools.camera.setCameraX(runtimeScene, gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0), "Otra", 0);
}
{gdjs.evtTools.camera.setCameraY(runtimeScene, gdjs.evtTools.camera.getCameraY(runtimeScene, "", 0), "Otra", 0);
}
}

}


};gdjs.Escenario_32menu_32rosarioCode.eventsList4 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("boton_gozoso"), gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length;i<l;++i) {
    if ( gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[k] = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i];
        ++k;
    }
}
gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1 */
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Misterios gozosos", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("botón_luminoso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length;i<l;++i) {
    if ( gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[k] = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i];
        ++k;
    }
}
gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1 */
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Misterios luminosos", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("botón_glosioso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length;i<l;++i) {
    if ( gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[k] = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i];
        ++k;
    }
}
gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1 */
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Misterios gloriosos", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("botón_doloroso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length;i<l;++i) {
    if ( gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[k] = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i];
        ++k;
    }
}
gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1 */
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Escena Rosario dolor", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("boton_gozoso"), gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1);
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("botón_doloroso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1);
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("botón_glosioso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1);
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("botón_luminoso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1);
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("volver"), gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length;i<l;++i) {
    if ( gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[k] = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i];
        ++k;
    }
}
gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Escena principal", false);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(5).getAsString() == "verde");
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("FONDO"), gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite6"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite7"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite8"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1);
gdjs.copyArray(runtimeScene.getObjects("abajo"), gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1);
gdjs.copyArray(runtimeScene.getObjects("boton_gozoso"), gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1);
gdjs.copyArray(runtimeScene.getObjects("botón_doloroso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1);
gdjs.copyArray(runtimeScene.getObjects("botón_glosioso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1);
gdjs.copyArray(runtimeScene.getObjects("botón_luminoso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1);
gdjs.copyArray(runtimeScene.getObjects("fondo_Rosario_menu_"), gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1);
gdjs.copyArray(runtimeScene.getObjects("volver"), gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1);
gdjs.copyArray(runtimeScene.getObjects("volver_a_inicio"), gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1);
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(5).getAsString() == "azul");
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("FONDO"), gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite6"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite7"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite8"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1);
gdjs.copyArray(runtimeScene.getObjects("abajo"), gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1);
gdjs.copyArray(runtimeScene.getObjects("boton_gozoso"), gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1);
gdjs.copyArray(runtimeScene.getObjects("botón_doloroso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1);
gdjs.copyArray(runtimeScene.getObjects("botón_glosioso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1);
gdjs.copyArray(runtimeScene.getObjects("botón_luminoso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1);
gdjs.copyArray(runtimeScene.getObjects("fondo_Rosario_menu_"), gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1);
gdjs.copyArray(runtimeScene.getObjects("volver"), gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1);
gdjs.copyArray(runtimeScene.getObjects("volver_a_inicio"), gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1);
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", true);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", true);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(5).getAsString() == "amarillo");
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("FONDO"), gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite6"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite7"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite8"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1);
gdjs.copyArray(runtimeScene.getObjects("abajo"), gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1);
gdjs.copyArray(runtimeScene.getObjects("boton_gozoso"), gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1);
gdjs.copyArray(runtimeScene.getObjects("botón_doloroso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1);
gdjs.copyArray(runtimeScene.getObjects("botón_glosioso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1);
gdjs.copyArray(runtimeScene.getObjects("botón_luminoso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1);
gdjs.copyArray(runtimeScene.getObjects("fondo_Rosario_menu_"), gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1);
gdjs.copyArray(runtimeScene.getObjects("volver"), gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1);
gdjs.copyArray(runtimeScene.getObjects("volver_a_inicio"), gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1);
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", true);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", true);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(5).getAsString() == "rosa");
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("FONDO"), gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite6"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite7"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite8"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1);
gdjs.copyArray(runtimeScene.getObjects("abajo"), gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1);
gdjs.copyArray(runtimeScene.getObjects("boton_gozoso"), gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1);
gdjs.copyArray(runtimeScene.getObjects("botón_doloroso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1);
gdjs.copyArray(runtimeScene.getObjects("botón_glosioso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1);
gdjs.copyArray(runtimeScene.getObjects("botón_luminoso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1);
gdjs.copyArray(runtimeScene.getObjects("fondo_Rosario_menu_"), gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1);
gdjs.copyArray(runtimeScene.getObjects("volver"), gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1);
gdjs.copyArray(runtimeScene.getObjects("volver_a_inicio"), gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1);
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", true);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", true);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.storage.readStringFromJSONFile("ruah", "temaCustom", runtimeScene, runtimeScene.getGame().getVariables().getFromIndex(6));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(5).getAsString() == "personalizado");
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("FONDO"), gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite6"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite7"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite8"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1);
gdjs.copyArray(runtimeScene.getObjects("abajo"), gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1);
gdjs.copyArray(runtimeScene.getObjects("boton_gozoso"), gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1);
gdjs.copyArray(runtimeScene.getObjects("botón_doloroso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1);
gdjs.copyArray(runtimeScene.getObjects("botón_glosioso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1);
gdjs.copyArray(runtimeScene.getObjects("botón_luminoso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1);
gdjs.copyArray(runtimeScene.getObjects("fondo_Rosario_menu_"), gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1);
gdjs.copyArray(runtimeScene.getObjects("volver"), gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1);
gdjs.copyArray(runtimeScene.getObjects("volver_a_inicio"), gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(5).setString(gdjs.evtTools.common.toString(Math.round(gdjs.evtTools.common.toNumber(gdjs.evtTools.string.subStr(runtimeScene.getGame().getVariables().getFromIndex(6).getAsString(), 0, gdjs.evtTools.string.strFind(runtimeScene.getGame().getVariables().getFromIndex(6).getAsString(), ";"))) * 0.55)) + ";" + gdjs.evtTools.common.toString(Math.round(gdjs.evtTools.common.toNumber(gdjs.evtTools.string.subStr(gdjs.evtTools.string.subStr(runtimeScene.getGame().getVariables().getFromIndex(6).getAsString(), gdjs.evtTools.string.strFind(runtimeScene.getGame().getVariables().getFromIndex(6).getAsString(), ";") + 1, gdjs.evtTools.string.strLen(runtimeScene.getGame().getVariables().getFromIndex(6).getAsString())), 0, gdjs.evtTools.string.strFind(gdjs.evtTools.string.subStr(runtimeScene.getGame().getVariables().getFromIndex(6).getAsString(), gdjs.evtTools.string.strFind(runtimeScene.getGame().getVariables().getFromIndex(6).getAsString(), ";") + 1, gdjs.evtTools.string.strLen(runtimeScene.getGame().getVariables().getFromIndex(6).getAsString())), ";"))) * 0.55)) + ";" + gdjs.evtTools.common.toString(Math.round(gdjs.evtTools.common.toNumber(gdjs.evtTools.string.subStr(gdjs.evtTools.string.subStr(runtimeScene.getGame().getVariables().getFromIndex(6).getAsString(), gdjs.evtTools.string.strFind(runtimeScene.getGame().getVariables().getFromIndex(6).getAsString(), ";") + 1, gdjs.evtTools.string.strLen(runtimeScene.getGame().getVariables().getFromIndex(6).getAsString())), gdjs.evtTools.string.strFind(gdjs.evtTools.string.subStr(runtimeScene.getGame().getVariables().getFromIndex(6).getAsString(), gdjs.evtTools.string.strFind(runtimeScene.getGame().getVariables().getFromIndex(6).getAsString(), ";") + 1, gdjs.evtTools.string.strLen(runtimeScene.getGame().getVariables().getFromIndex(6).getAsString())), ";") + 1, gdjs.evtTools.string.strLen(runtimeScene.getGame().getVariables().getFromIndex(6).getAsString()))) * 0.55)));
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setString(gdjs.evtTools.common.toString(Math.round(gdjs.evtTools.common.toNumber(gdjs.evtTools.string.subStr(runtimeScene.getGame().getVariables().getFromIndex(6).getAsString(), 0, gdjs.evtTools.string.strFind(runtimeScene.getGame().getVariables().getFromIndex(6).getAsString(), ";"))) * 0.25 + 191)) + ";" + gdjs.evtTools.common.toString(Math.round(gdjs.evtTools.common.toNumber(gdjs.evtTools.string.subStr(gdjs.evtTools.string.subStr(runtimeScene.getGame().getVariables().getFromIndex(6).getAsString(), gdjs.evtTools.string.strFind(runtimeScene.getGame().getVariables().getFromIndex(6).getAsString(), ";") + 1, gdjs.evtTools.string.strLen(runtimeScene.getGame().getVariables().getFromIndex(6).getAsString())), 0, gdjs.evtTools.string.strFind(gdjs.evtTools.string.subStr(runtimeScene.getGame().getVariables().getFromIndex(6).getAsString(), gdjs.evtTools.string.strFind(runtimeScene.getGame().getVariables().getFromIndex(6).getAsString(), ";") + 1, gdjs.evtTools.string.strLen(runtimeScene.getGame().getVariables().getFromIndex(6).getAsString())), ";"))) * 0.25 + 191)) + ";" + gdjs.evtTools.common.toString(Math.round(gdjs.evtTools.common.toNumber(gdjs.evtTools.string.subStr(gdjs.evtTools.string.subStr(runtimeScene.getGame().getVariables().getFromIndex(6).getAsString(), gdjs.evtTools.string.strFind(runtimeScene.getGame().getVariables().getFromIndex(6).getAsString(), ";") + 1, gdjs.evtTools.string.strLen(runtimeScene.getGame().getVariables().getFromIndex(6).getAsString())), gdjs.evtTools.string.strFind(gdjs.evtTools.string.subStr(runtimeScene.getGame().getVariables().getFromIndex(6).getAsString(), gdjs.evtTools.string.strFind(runtimeScene.getGame().getVariables().getFromIndex(6).getAsString(), ";") + 1, gdjs.evtTools.string.strLen(runtimeScene.getGame().getVariables().getFromIndex(6).getAsString())), ";") + 1, gdjs.evtTools.string.strLen(runtimeScene.getGame().getVariables().getFromIndex(6).getAsString()))) * 0.25 + 191)));
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("AzulOscuro", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("AzulClaro", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("AmarilloOscuro", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("AmarilloClaro", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("RosaOscuro", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("RosaClaro", false);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").setEffectStringParameter("CustomOscuro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(5).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").setEffectStringParameter("CustomOscuro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(5).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").setEffectStringParameter("CustomOscuro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(5).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").setEffectStringParameter("CustomOscuro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(5).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").setEffectStringParameter("CustomOscuro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(5).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").setEffectStringParameter("CustomOscuro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(5).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").setEffectStringParameter("CustomOscuro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(5).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").setEffectStringParameter("CustomOscuro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(5).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").setEffectStringParameter("CustomOscuro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(5).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").setEffectStringParameter("CustomOscuro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(5).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").setEffectStringParameter("CustomOscuro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(5).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").setEffectStringParameter("CustomOscuro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(5).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").setEffectStringParameter("CustomOscuro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(5).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").setEffectStringParameter("CustomOscuro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(5).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").setEffectStringParameter("CustomOscuro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(5).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").setEffectStringParameter("CustomOscuro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(5).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").setEffectStringParameter("CustomOscuro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(5).getAsString());
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").setEffectStringParameter("CustomMedio", "newColor", runtimeScene.getGame().getVariables().getFromIndex(6).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").setEffectStringParameter("CustomMedio", "newColor", runtimeScene.getGame().getVariables().getFromIndex(6).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").setEffectStringParameter("CustomMedio", "newColor", runtimeScene.getGame().getVariables().getFromIndex(6).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").setEffectStringParameter("CustomMedio", "newColor", runtimeScene.getGame().getVariables().getFromIndex(6).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").setEffectStringParameter("CustomMedio", "newColor", runtimeScene.getGame().getVariables().getFromIndex(6).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").setEffectStringParameter("CustomMedio", "newColor", runtimeScene.getGame().getVariables().getFromIndex(6).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").setEffectStringParameter("CustomMedio", "newColor", runtimeScene.getGame().getVariables().getFromIndex(6).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").setEffectStringParameter("CustomMedio", "newColor", runtimeScene.getGame().getVariables().getFromIndex(6).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").setEffectStringParameter("CustomMedio", "newColor", runtimeScene.getGame().getVariables().getFromIndex(6).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").setEffectStringParameter("CustomMedio", "newColor", runtimeScene.getGame().getVariables().getFromIndex(6).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").setEffectStringParameter("CustomMedio", "newColor", runtimeScene.getGame().getVariables().getFromIndex(6).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").setEffectStringParameter("CustomMedio", "newColor", runtimeScene.getGame().getVariables().getFromIndex(6).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").setEffectStringParameter("CustomMedio", "newColor", runtimeScene.getGame().getVariables().getFromIndex(6).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").setEffectStringParameter("CustomMedio", "newColor", runtimeScene.getGame().getVariables().getFromIndex(6).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").setEffectStringParameter("CustomMedio", "newColor", runtimeScene.getGame().getVariables().getFromIndex(6).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").setEffectStringParameter("CustomMedio", "newColor", runtimeScene.getGame().getVariables().getFromIndex(6).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").setEffectStringParameter("CustomMedio", "newColor", runtimeScene.getGame().getVariables().getFromIndex(6).getAsString());
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").setEffectStringParameter("CustomClaro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(4).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").setEffectStringParameter("CustomClaro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(4).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").setEffectStringParameter("CustomClaro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(4).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").setEffectStringParameter("CustomClaro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(4).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").setEffectStringParameter("CustomClaro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(4).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").setEffectStringParameter("CustomClaro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(4).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").setEffectStringParameter("CustomClaro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(4).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").setEffectStringParameter("CustomClaro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(4).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").setEffectStringParameter("CustomClaro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(4).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").setEffectStringParameter("CustomClaro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(4).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").setEffectStringParameter("CustomClaro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(4).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").setEffectStringParameter("CustomClaro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(4).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").setEffectStringParameter("CustomClaro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(4).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").setEffectStringParameter("CustomClaro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(4).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").setEffectStringParameter("CustomClaro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(4).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").setEffectStringParameter("CustomClaro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(4).getAsString());
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").setEffectStringParameter("CustomClaro", "newColor", runtimeScene.getScene().getVariables().getFromIndex(4).getAsString());
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("CustomOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("CustomOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("CustomOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("CustomOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("CustomOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("CustomOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("CustomOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("CustomOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("CustomOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("CustomOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("CustomOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("CustomOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("CustomOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("CustomOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("CustomOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("CustomOscuro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("CustomOscuro", true);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("CustomMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("CustomMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("CustomMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("CustomMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("CustomMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("CustomMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("CustomMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("CustomMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("CustomMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("CustomMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("CustomMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("CustomMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("CustomMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("CustomMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("CustomMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("CustomMedio", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("CustomMedio", true);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").enableEffect("CustomClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").enableEffect("CustomClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").enableEffect("CustomClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").enableEffect("CustomClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").enableEffect("CustomClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").enableEffect("CustomClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").enableEffect("CustomClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").enableEffect("CustomClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").enableEffect("CustomClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").enableEffect("CustomClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").enableEffect("CustomClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").enableEffect("CustomClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").enableEffect("CustomClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").enableEffect("CustomClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").enableEffect("CustomClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").enableEffect("CustomClaro", true);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").enableEffect("CustomClaro", true);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(5).getAsString() == "personalizado");
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.Escenario_32menu_32rosarioCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs.Escenario_32menu_32rosarioCode.eventsList1(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("FONDO"), gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite6"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite7"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite8"), gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1);
gdjs.copyArray(runtimeScene.getObjects("abajo"), gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1);
gdjs.copyArray(runtimeScene.getObjects("boton_gozoso"), gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1);
gdjs.copyArray(runtimeScene.getObjects("botón_doloroso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1);
gdjs.copyArray(runtimeScene.getObjects("botón_glosioso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1);
gdjs.copyArray(runtimeScene.getObjects("botón_luminoso"), gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1);
gdjs.copyArray(runtimeScene.getObjects("fondo_Rosario_menu_"), gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1);
gdjs.copyArray(runtimeScene.getObjects("volver"), gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1);
gdjs.copyArray(runtimeScene.getObjects("volver_a_inicio"), gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1);
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").setEffectDoubleParameter("AzulClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").setEffectDoubleParameter("AzulClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").setEffectDoubleParameter("AzulClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").setEffectDoubleParameter("AzulClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").setEffectDoubleParameter("AzulClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").setEffectDoubleParameter("AzulClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").setEffectDoubleParameter("AzulClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").setEffectDoubleParameter("AzulClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").setEffectDoubleParameter("AzulClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").setEffectDoubleParameter("AzulClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").setEffectDoubleParameter("AzulClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").setEffectDoubleParameter("AzulClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").setEffectDoubleParameter("AzulClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").setEffectDoubleParameter("AzulClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").setEffectDoubleParameter("AzulClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").setEffectDoubleParameter("AzulClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").setEffectDoubleParameter("AzulClaro", "epsilon", 0.08);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").setEffectDoubleParameter("AmarilloClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").setEffectDoubleParameter("AmarilloClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").setEffectDoubleParameter("AmarilloClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").setEffectDoubleParameter("AmarilloClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").setEffectDoubleParameter("AmarilloClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").setEffectDoubleParameter("AmarilloClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").setEffectDoubleParameter("AmarilloClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").setEffectDoubleParameter("AmarilloClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").setEffectDoubleParameter("AmarilloClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").setEffectDoubleParameter("AmarilloClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").setEffectDoubleParameter("AmarilloClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").setEffectDoubleParameter("AmarilloClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").setEffectDoubleParameter("AmarilloClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").setEffectDoubleParameter("AmarilloClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").setEffectDoubleParameter("AmarilloClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").setEffectDoubleParameter("AmarilloClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").setEffectDoubleParameter("AmarilloClaro", "epsilon", 0.08);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").setEffectDoubleParameter("RosaClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").setEffectDoubleParameter("RosaClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").setEffectDoubleParameter("RosaClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").setEffectDoubleParameter("RosaClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").setEffectDoubleParameter("RosaClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").setEffectDoubleParameter("RosaClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").setEffectDoubleParameter("RosaClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").setEffectDoubleParameter("RosaClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").setEffectDoubleParameter("RosaClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").setEffectDoubleParameter("RosaClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").setEffectDoubleParameter("RosaClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").setEffectDoubleParameter("RosaClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").setEffectDoubleParameter("RosaClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").setEffectDoubleParameter("RosaClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").setEffectDoubleParameter("RosaClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").setEffectDoubleParameter("RosaClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").setEffectDoubleParameter("RosaClaro", "epsilon", 0.08);
}
}
{for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1[i].getBehavior("Effect").setEffectDoubleParameter("CustomClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1[i].getBehavior("Effect").setEffectDoubleParameter("CustomClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1[i].getBehavior("Effect").setEffectDoubleParameter("CustomClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1[i].getBehavior("Effect").setEffectDoubleParameter("CustomClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1[i].getBehavior("Effect").setEffectDoubleParameter("CustomClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1[i].getBehavior("Effect").setEffectDoubleParameter("CustomClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1[i].getBehavior("Effect").setEffectDoubleParameter("CustomClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1[i].getBehavior("Effect").setEffectDoubleParameter("CustomClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1[i].getBehavior("Effect").setEffectDoubleParameter("CustomClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1[i].getBehavior("Effect").setEffectDoubleParameter("CustomClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1[i].getBehavior("Effect").setEffectDoubleParameter("CustomClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1[i].getBehavior("Effect").setEffectDoubleParameter("CustomClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1[i].getBehavior("Effect").setEffectDoubleParameter("CustomClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1[i].getBehavior("Effect").setEffectDoubleParameter("CustomClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1[i].getBehavior("Effect").setEffectDoubleParameter("CustomClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1[i].getBehavior("Effect").setEffectDoubleParameter("CustomClaro", "epsilon", 0.08);
}
for(var i = 0, len = gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1[i].getBehavior("Effect").setEffectDoubleParameter("CustomClaro", "epsilon", 0.08);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtsExt__PinchGesture__EnableCameraPinch.func(runtimeScene, true, null);
}
{gdjs.evtsExt__PinchGesture__SetCameraPinchLayer.func(runtimeScene, "", null);
}
{gdjs.evtsExt__PinchGesture__SetCameraPinchConstraint.func(runtimeScene, "Zoom only", null);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.camera.getCameraZoom(runtimeScene, "", 0) < 1);
}
if (isConditionTrue_0) {
{gdjs.evtTools.camera.setCameraZoom(runtimeScene, 1, "", 0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.camera.getCameraZoom(runtimeScene, "", 0) > 4);
}
if (isConditionTrue_0) {
{gdjs.evtTools.camera.setCameraZoom(runtimeScene, 4, "", 0);
}
}

}


{


let isConditionTrue_0 = false;
{
{gdjs.evtTools.camera.setCameraZoom(runtimeScene, gdjs.evtTools.camera.getCameraZoom(runtimeScene, "", 0), "Otra", 0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(gdjs.evtTools.camera.getCameraY(runtimeScene, "", 0));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0));
}
{runtimeScene.getScene().getVariables().getFromIndex(8).setNumber(gdjs.evtTools.input.getCursorY(runtimeScene, "", 0));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.camera.getCameraZoom(runtimeScene, "", 0) > 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.camera.setCameraX(runtimeScene, gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0) + (runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() - gdjs.evtTools.input.getCursorX(runtimeScene, "", 0)), "", 0);
}
{gdjs.evtTools.camera.setCameraY(runtimeScene, gdjs.evtTools.camera.getCameraY(runtimeScene, "", 0) + (runtimeScene.getScene().getVariables().getFromIndex(8).getAsNumber() - gdjs.evtTools.input.getCursorY(runtimeScene, "", 0)), "", 0);
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0));
}
{runtimeScene.getScene().getVariables().getFromIndex(8).setNumber(gdjs.evtTools.input.getCursorY(runtimeScene, "", 0));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.camera.getCameraZoom(runtimeScene, "", 0) == 1);
}
if (isConditionTrue_0) {
{gdjs.evtTools.camera.setCameraX(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber(), "", 0);
}
{gdjs.evtTools.camera.setCameraY(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber(), "", 0);
}
}

}


{


gdjs.Escenario_32menu_32rosarioCode.eventsList3(runtimeScene);
}


};

gdjs.Escenario_32menu_32rosarioCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDcancioneroObjects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDcancioneroObjects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDcancioneroObjects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDcanta_9595tu_9595feObjects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDcanta_9595tu_9595feObjects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDcanta_9595tu_9595feObjects3.length = 0;

gdjs.Escenario_32menu_32rosarioCode.eventsList4(runtimeScene);
gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDfondo_9595Rosario_9595menu_9595Objects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595glosiosoObjects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595luminosoObjects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDbot_95243n_9595dolorosoObjects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDvolver_9595a_9595inicioObjects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDFONDOObjects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDboton_9595gozosoObjects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDvolverObjects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSpriteObjects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite2Objects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite3Objects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite4Objects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite5Objects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite6Objects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite7Objects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDabajoObjects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDNewSprite8Objects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDcancioneroObjects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDcancioneroObjects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDcancioneroObjects3.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDcanta_9595tu_9595feObjects1.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDcanta_9595tu_9595feObjects2.length = 0;
gdjs.Escenario_32menu_32rosarioCode.GDcanta_9595tu_9595feObjects3.length = 0;


return;

}

gdjs['Escenario_32menu_32rosarioCode'] = gdjs.Escenario_32menu_32rosarioCode;
