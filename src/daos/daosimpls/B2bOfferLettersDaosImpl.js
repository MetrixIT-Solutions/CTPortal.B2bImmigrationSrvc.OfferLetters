/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by SkillworksIT <contact@skillworksit.com>, Aug 2024
 */

var { v4: uuidv4 } = require('uuid');
const moment = require('moment');

const cs = require('../../services/CommonSrvc');
const { uType, openStatus } = require('../../consts/B2bOfferLettersConsts.json');
const bOfrLtrs = require('../../schemas/B2bOfferLetters');
const bOfrLtrsLcs = require('../../schemas/B2bOfferLettersLcs');
const bOfrLtrsStsLcs = require('../../schemas/B2bOfferLettersStsLcs');

const createOfrLtrObj = (reqBody, tData) => {
  const obj = setOfferLtrData(reqBody, tData);
  const ofrLtrObj = new bOfrLtrs(obj);
  const ofrLtrLcsObj = { ...obj, ol: ofrLtrObj._id, _id: uuidv4() }
  const ofrLtrLcs = new bOfrLtrsLcs(ofrLtrLcsObj);
  const ofrLtrStsLcs = new bOfrLtrsStsLcs(ofrLtrLcsObj);
  return { ofrLtrObj, ofrLtrLcs, ofrLtrStsLcs }
}

const setOfrLtrData = (resData, reqBody) => {
  return {
    ...reqBody,
    euUser: resData._id,
    euName: resData.name,
    euMobCcNum: resData.mobCcNum,
    euEmID: resData.emID,
    euUID: resData.refUID,
    euPrimary: resData.myPrimary
  }
}

const ofrLtrListObj = (reqBody, tData) => {
  return setListQuery(reqBody, tData);
}
const ofrLtrQry = (_id, b2b) => {
    return { _id, delFlag: false, b2b };
}

const setOfrLtrStsUpdateData = (reqBody, olfPath, file, tData) => {
  const curUtc = cs.currUTCObj();
  return {
    olStatus: reqBody.olStatus,
    olsNotes: reqBody.olsNotes,

    olfName: file.filename,
    olfaName: file.originalname,
    olfPath,

    uuType: uType,
    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr,
  };
}

const setLcsData = (resData, type, tData) => {
  const curUtc = cs.currUTCObj();
  const obj = {
    ...resData,
    _id: uuidv4(),
    ol: resData._id,

    cuType: uType,
    cUser: tData.iss,
    cuName: tData.fn + ' ' + tData.ln,
    cDate: curUtc.currUTCDtTm,
    cDtStr: curUtc.currUTCDtTmStr
  };
  const ofStsLcs = type == 'status' ? new bOfrLtrsStsLcs(obj) : {};
  const ofLcs = new bOfrLtrsLcs(obj)
  return {ofLcs, ofStsLcs}
}
const setCanLcsData = (resData, reqBody) => {
  const curUtc = cs.currUTCObj();
  const obj = {
    ...resData,
    _id: uuidv4(),
    ol: resData._id,

    cuType: reqBody.uuType,
    cUser: reqBody.uUser,
    cuName: reqBody.uuName,
    cDate: curUtc.currUTCDtTm,
    cDtStr: curUtc.currUTCDtTmStr
  };
  const ofLcs = new bOfrLtrsLcs(obj);
  return ofLcs;
}

const updateOfrLtrCaseQry = (reqBody, tData) => {
  const curUtc = cs.currUTCObj();
  return {
    olcNum: reqBody.olcNum,

    uuType: uType,
    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr,
  }
}
const getStsLfcsQry = (ol, b2b) => {
  return { ol, b2b };
}

const updateOlpAprvdQry = (euUser, tData) => {
  const curUtc = cs.currUTCObj();
  const query = { euUser, delFlag: false, b2b: tData.b2b };
  const upObj = {
    olpApproved: true,

    uuType: uType,
    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr,
  };
  return { query, upObj };
}

const tempData = (data) => {
  const temp = data.temp?.length ? data.temp : [];
  return {
    tempId: temp[0]._id,
    tdCount: temp[0].tdCount,
    lid: data._id,
    leadId: data.oId,
    lType: data.lType,
    team: data.team,
    tName: data.tName,
    tCode: data.tCode,
    report: data.report,
    rprtName: data.rprtName,
    rprtPrimary: data.rprtPrimary,
    pReports: data.pReports,
    euUser: data.euUser,
    euName: data.euName,
    euMobCcNum: data.euMobCcNum,
    euEmID: data.euEmID,
    euUID: data.euUID,
    euPrimary: data.euPrimary,
  };
}

const updateOlPriorityQry = (reqBody, tData) => {
  const curUtc = cs.currUTCObj();
  return {
    priority: reqBody.priority,

    uuType: uType,
    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr
  }
}

const setOfrltCountObj = (reqBody) => {
  const curUtc = cs.currUTCObj();
  const query = { _id: reqBody.lid, 'temp._id': reqBody.tempId, delFlag: false};
  const uSetObj = reqBody.upType == 'Approve' ? {
    'temp.$.tdaCount': reqBody.tdaCount,
  } : {
    'temp.$.tdpCount': reqBody.tdpCount, 
    'temp.$.tdaCount': reqBody.tdaCount,
    'temp.$.tdcCount': reqBody.tdcCount,
    'temp.$.tdoCount': reqBody.tdoCount,
  }
  const updateObj = {
    $set: {
      ...uSetObj,
      olStatus: 'Review',
      olVerified: reqBody?.tdCount == reqBody.tdaCount ? 'Verified' : 'Pending',
      uuType: uType,
      uDate: curUtc.currUTCDtTm,
      uDtStr: curUtc.currUTCDtTmStr
    }
  };
  return {query, updateObj};
}

const deleteOfrLtrQry = (recordId, reqBody, tData) => {
  const curUtc = cs.currUTCObj();
  const delDtTm = moment.utc().format('YYYYMMDDHHmmss');  
  const query = { _id: recordId, delFlag: false, b2b: tData.b2b };
  const upDateObj = {
    delFlag: true,

    oId: reqBody.oId + '_DEL_' + delDtTm,
    olcNum: reqBody.olcNum + '_DEL_' + delDtTm,
    uuType: uType,
    uUser: tData.iss,
    uName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr
  }        
  return { query,  upDateObj };
}

module.exports = {
  createOfrLtrObj, setOfrLtrData, ofrLtrListObj, ofrLtrQry, setOfrLtrStsUpdateData, setLcsData, setCanLcsData, updateOfrLtrCaseQry, getStsLfcsQry, updateOlpAprvdQry, tempData, updateOlPriorityQry,
  setOfrltCountObj, deleteOfrLtrQry
};

const setOfferLtrData = (reqBody, tData) => {
  const curUtc = cs.currUTCObj();
  const pReports = tData.ut == 'Employee'? [...new Set([...reqBody.pReports, tData.iss])] : [...new Set(reqBody.pReports)];
  const year = curUtc.currUTCYear - 2025;
  const day = curUtc.currUTCDayOfYear;
  const cuTmInScnds = curUtc.time;
  const nm = reqBody.euName.replace(/\s+$/, '').toUpperCase();
  const name = cs.randomStrGen(nm, 3);
  const oId = 'O' + year + day + '-' + name + cuTmInScnds;
  const olcNum = 'C' + year + day + '-' + name + cuTmInScnds;
  const rprtName = tData.ut != 'Employee' ? reqBody.rprtName: tData.fn + ' ' + tData.ln;
  const searchStr = reqBody.euName + '<#$>' + reqBody.euEmID + '<#$>' + reqBody.tName + '<#$>' + rprtName + '<#$>' + oId + '<#$>' + olcNum + '<#$>' + '<#$>' + reqBody.euMobCcNum;

  return {
    _id: uuidv4(),
    idSeq: {
      seq: curUtc.currUTCYear + curUtc.currUTCMnt + curUtc.currUTCDay,
      year: curUtc.currUTCYear,
      month: curUtc.currUTCMnt,
      day: curUtc.currUTCDay
    },
    b2b: tData.b2b,
    b2bName: tData.bn,
    b2bCode: tData.bc,

    refType: reqBody.refType,
    refByUser: reqBody.refByUser || '',
    refByUID: reqBody.refByUID || '',
    refByName: reqBody.refByName,

    org: reqBody.org ? reqBody.org : tData.org,
    orgName: reqBody.orgName ? reqBody.orgName : tData.on,
    orgCode: reqBody.orgCode ? reqBody.orgCode : tData.oc,

    obId: reqBody.obId || '',
    obName: reqBody.obName || '',
    obCode: reqBody.obCode || '',

    team: reqBody.team,
    tName: reqBody.tName,
    tCode: reqBody.tCode,
    searchStr,

    report: tData.ut != 'Employee' ? reqBody.report : tData.iss,
    rprtName,
    rprtPrimary: tData.ut != 'Employee' ? reqBody.rprtPrimary: tData.mp,
    pReports,

    euUser: reqBody.euUser,
    euName: reqBody.euName,
    euMobCcNum: reqBody.euMobCcNum || '',
    euEmID: reqBody.euEmID,
    euUID: reqBody.euUID,
    euPrimary: reqBody.euPrimary,

    oId,
    olcNum,
    olNotes: reqBody.olNotes || '',
    olStatus: openStatus,
    olsNotes: reqBody.olsNotes || '',
    olpApproved: reqBody.olpApproved || false,
    olVerified: reqBody.olVerified || false,

    temp: reqBody.temp || [],

    priority: reqBody.priority || '999',

    cuType: uType,
    cUser: tData.iss,
    cuName: tData.fn + ' ' + tData.ln,
    cDate: curUtc.currUTCDtTm,
    cDtStr: curUtc.currUTCDtTmStr,
    uuType: uType,
    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr,
  };
}

const setListQuery = (reqBody, tData) => {
  const searchStr = reqBody?.searchStr || '';
  const status = reqBody?.status?.length ? { olStatus: { $in: reqBody.status } } : {};
  const pReports = (tData.ut != 'Employee') ? {} : { pReports: { $in: [tData.iss] } }
  const matchQuery = {
    delFlag: false,
    b2b: tData.b2b,
    ...status,
    ...pReports,
    $or: [
      { 'searchStr': { $regex: searchStr, $options: 'i' } }
    ]
  };
  var countQuery = [
    { $match: { delFlag: false, b2b: tData.b2b, ...pReports } },
    { $group: { _id: '$olStatus', count: { $sum: 1 } } }
  ]
  return { matchQuery, countQuery };
};
