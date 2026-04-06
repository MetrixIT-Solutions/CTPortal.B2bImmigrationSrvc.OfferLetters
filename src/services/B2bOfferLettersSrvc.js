/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const config = require('config');

const cs = require('./CommonSrvc');
const bOfrLtrDaoimpl = require('../daos/daosimpls/B2bOfferLettersDaosImpl');
const bOfrLtrDao = require('../daos/B2bOfferLettersDaos');
const bOfrLtrSrvImpl = require('./srvcimpls/B2bOfferLettersSrvcImpl');
const ApiCalls = require('../ApiCalls');
const SetRes = require('../SetRes');
const awsS3bucket = require('../AwsS3Bucket');
const { uniq } = require('../consts/B2bOfferLettersConsts.json');

const postB2bOfrLtrCreate = async (req, tData, callback) => {
  const reqBody = req.body; td = tData.tokenData;
  if (reqBody.euUser) {
    reqBody['olpApproved'] = true;
    creatOfrLtrData(reqBody, tData, callback);
  } else {
    const rptObj = td.ut === 'Employee' && !reqBody.report ? {report: td.iss, rprtName: td.fn + ' ' + td.ln, rprtPrimary: td.mp, pReports: [...reqBody.pReports, td.iss]} : {};
    ApiCalls.createInvApi({ ...reqBody, iFrom: 'Offer Letter',...rptObj }, req.headers.ctpb2bua, tData.ctpb2batoken, (err, resObj) => {
      if (resObj?.status == '200') {
        const data = resObj.resData.result;
        const setOfrLtr = bOfrLtrDaoimpl.setOfrLtrData(data, reqBody);
        creatOfrLtrData(setOfrLtr, tData, callback);
      } else {
        if (err?.data?.status == '105') {
          const cf = SetRes.uniqueErr(uniq.emErr);
          callback(cf);
        } else {
          const cf = SetRes.createFailed({});
          callback(cf);
        }
      }
    })
  }
}

const getB2bOfrLtrsList = (reqBody, tData, callback) => {
  const obj = bOfrLtrDaoimpl.ofrLtrListObj(reqBody, tData);
  bOfrLtrSrvImpl.getB2OfrltrsListWithAsync(obj.matchQuery, obj.countQuery, reqBody, callback);
}

const putB2bOfrLtrStatusUpdate = async(req, tData, callback) => {
  const file = req.file || {}; recordId = req.params.recordId; reqBody = JSON.parse(req.body.offLtrData);
  const id = req.file.destination.split('files/')[1];
  const uplRes = req.file ? await awsS3bucket.awsS3Upload(id) : false;
  uplRes && cs.dltFolder([req.file]);
  const olfPath = uplRes ? config.awsS3Bucket + config.awsS3Cklst + file.path.split('files')[1] : req.file ? config.apiHost + file.path : '';
  const qry = bOfrLtrDaoimpl.ofrLtrQry(recordId, tData.b2b);
  const uObj = bOfrLtrDaoimpl.setOfrLtrStsUpdateData(reqBody, olfPath, file, tData);
  bOfrLtrDao.updateB2bOfrLtr(qry, uObj, async(resObj) => {
    if (resObj.status == '200') {
      const obj = Object.assign({}, resObj.resData.result.toObject())
      const stcLcsObj = bOfrLtrDaoimpl.setLcsData(obj, 'status', tData);
      bOfrLtrDao.commonCreateFunc(stcLcsObj.ofLcs, (resObj2) => { });
      bOfrLtrDao.commonCreateFunc(stcLcsObj.ofStsLcs, (resObj3) => { });
      if(reqBody.olfPath){
        if (reqBody.olfPath.includes(config.awsS3Cklst)) {
          const exPath = reqBody.olfPath.split(config.awsS3Cklst);
          exPath.length > 1 && awsS3bucket.awsS3Delete(config.awsS3Cklst + exPath[1]);
        } else if(reqBody.olfPath.includes(config.lclPath)) {
          const extpath = reqBody.olfPath.split('assets');
          const path = extpath.length > 1 ? [{destination: 'assets'+ extpath[1]}] : '';
          path && cs.dltFolder(path);
        }
      }
    } else {
      if (req.file) {
        const filesPath = [req.file];
        cs.dltFolder(filesPath);
      }
    }
    callback(resObj);
  });
}

const putB2bOfrLtrCaseUpdate = (recordId, reqBody, tData, callback) => {
  const qry = bOfrLtrDaoimpl.ofrLtrQry(recordId, tData.b2b);
  const upObj = bOfrLtrDaoimpl.updateOfrLtrCaseQry(reqBody, tData);
  bOfrLtrDao.updateB2bOfrLtr(qry, upObj, (resObj) => {
    if (resObj.status == '200') {
      const obj = Object.assign({}, resObj.resData.result.toObject())
      const lcsObj = bOfrLtrDaoimpl.setLcsData(obj, 'update', tData);
      bOfrLtrDao.commonCreateFunc(lcsObj.ofLcs, (resObj2) => { });
    }
    callback(resObj);
  });
}

const getB2bOfrLtrStsLfcsList = (recordId, tData, callback) => {
  const qry = bOfrLtrDaoimpl.getStsLfcsQry(recordId, tData.b2b);
  bOfrLtrDao.getB2bOfrLtrStsLfcsList(qry, callback);
}

const putB2bOlpAprvUpdate = (recordId, tData, callback) => {
  const obj = bOfrLtrDaoimpl.updateOlpAprvdQry(recordId, tData);
  bOfrLtrDao.updateB2bOfrLtr(obj.query, obj.upObj, (resObj) => {
    if (resObj.status == '200') {
      const obj = Object.assign({}, resObj.resData.result.toObject())
      const lcsObj = bOfrLtrDaoimpl.setLcsData(obj, 'update', tData);
      bOfrLtrDao.commonCreateFunc(lcsObj.ofLcs, (resObj2) => { });
    }
    callback(resObj);
  });
}

const putB2bOlPriorityUpdate = (recordId, reqBody, tData, callback) => {
  const qry = bOfrLtrDaoimpl.ofrLtrQry(recordId, tData.b2b);
  const upObj = bOfrLtrDaoimpl.updateOlPriorityQry(reqBody, tData);
  bOfrLtrDao.updateB2bOfrLtr(qry, upObj, (resObj) => {
    if (resObj.status == '200') {
      const obj = Object.assign({}, resObj.resData.result.toObject())
      const lcsObj = bOfrLtrDaoimpl.setLcsData(obj, 'update', tData);
      bOfrLtrDao.commonCreateFunc(lcsObj.ofLcs, (resObj2) => { });
    }
    callback(resObj);
  });
}

const postB2bOfrlTempCount = (reqBody, callback) => {
  const qryObj = bOfrLtrDaoimpl.setOfrltCountObj(reqBody);
  bOfrLtrDao.updateB2bOfrLtr(qryObj.query, qryObj.updateObj, resObj => {
    if (resObj.status == '200') {
      const obj = Object.assign({}, resObj.resData.result.toObject())
      const lcsObj = bOfrLtrDaoimpl.setCanLcsData(obj, reqBody.tempData);
      bOfrLtrDao.commonCreateFunc(lcsObj, (resObj2) => { });
    }
    callback(resObj);
  });
}

const putB2bOfrLtrDelete = (recordId, reqBody, tData, callback) => {  
  const obj = bOfrLtrDaoimpl.deleteOfrLtrQry(recordId, reqBody, tData);
  bOfrLtrDao.updateB2bOfrLtr(obj.query, obj.upDateObj, (resObj) => {    
    if (resObj.status == '200') {
      const obj1 = Object.assign({}, resObj.resData.result.toObject());
      const lcsObj = bOfrLtrDaoimpl.setLcsData(obj1, 'delete', tData);
      bOfrLtrDao.commonCreateFunc(lcsObj.ofLcs, (resObj2) => { });
    }
    callback(resObj);
  });
}

module.exports = {
  postB2bOfrLtrCreate, getB2bOfrLtrsList, putB2bOfrLtrStatusUpdate, putB2bOfrLtrCaseUpdate, getB2bOfrLtrStsLfcsList, 
  putB2bOlpAprvUpdate, putB2bOlPriorityUpdate, postB2bOfrlTempCount, putB2bOfrLtrDelete
};

const creatOfrLtrData = (reqBody, tData, callback) => {
  const obj = bOfrLtrDaoimpl.createOfrLtrObj(reqBody, tData.tokenData);
  bOfrLtrDao.commonCreateFunc(obj.ofrLtrObj, (resObj) => {
    if (resObj.status == '200') {
      bOfrLtrDao.commonCreateFunc(obj.ofrLtrLcs, (resObj1) => { });
      bOfrLtrDao.commonCreateFunc(obj.ofrLtrStsLcs, (resObj2) => { });
      if (reqBody?.temp?.length) {
        const olData = Object.assign({}, resObj.resData.result.toObject());
        const temData = bOfrLtrDaoimpl.tempData({ ...olData, lType: reqBody.lType });
        ApiCalls.b2bOfrLtrTempCkLstCreate(temData, tData.ctpb2batoken, (err, resObj) => { })
      }
    }
    callback(resObj);
  });
}