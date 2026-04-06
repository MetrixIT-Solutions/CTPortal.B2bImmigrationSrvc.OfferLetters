
/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

var fs = require('fs');
var multer = require('multer');
var {v4: uuidv4} = require('uuid');

const util = require('../lib/util');
const SetRes = require('../SetRes');
const tokens = require('../tokens');
const bOfrSrvc = require('../services/B2bOfferLettersSrvc');
const bOfrLtrCv = require('./apiVldns/B2bOfferLettersCtrlVldns');
const cs = require('../services/CommonSrvc');

const apiServerStatus = (req, res) => {
  const resObj = SetRes.apiServerStatus();
  util.sendApiRes(res, resObj);
}

var storage = multer.diskStorage({
  destination: async (req, file, callback) => {
    const imgid = await getFolderId(req.params?.recordId);
    var uplLoc = 'assets/files/' + imgid;
    if (!fs.existsSync(uplLoc)) {
      fs.mkdirSync(uplLoc);
    }
    callback(null, uplLoc);
  },
  filename: (req, file, callback) => {
    const rfname = cs.getCurDtTmName();
    const newFileName = `${rfname}-${file.originalname}`; // Rename file
    callback(null, newFileName);
  }
});

var upload = multer({ storage }).single('file');

const postB2bOfrLtrCreate = (req, res) => {
    const vds = bOfrLtrCv.createVldn(req);
    if (vds.flag) {
      tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
        const tv = bOfrLtrCv.tokenVldn(tData);
        if (tv.flag) {
          bOfrSrvc.postB2bOfrLtrCreate(req, tData, (resObj) => {
            const apiRes = { ...resObj, userObj: tData?.data };
            util.sendApiRes(res, apiRes);
          });
        } else util.sendApiRes(res, tv.result);
      });
    } else util.sendApiRes(res, vds.result);
}

const getB2bOfrLtrsList = (req, res) => {
  const vds = bOfrLtrCv.listVldn(req);
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tv = bOfrLtrCv.tokenVldn(tData);
      if (tv.flag) {
        bOfrSrvc.getB2bOfrLtrsList(req.body, tData.tokenData, (resObj) => {
          const apiRes = { ...resObj, userObj: tData?.data };
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tv.result);
    });
  } else util.sendApiRes(res, vds.result);
}

const putB2bOfrLtrStatusUpdate = (req, res) => {
  upload(req, res, (err) => {
  const vds = bOfrLtrCv.euOfrLtrStatusVldn(req);
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tv = bOfrLtrCv.tokenVldn(tData);
      if (tv.flag) {
        bOfrSrvc.putB2bOfrLtrStatusUpdate(req, tData.tokenData, (resObj) => {
          const apiRes = { ...resObj, userObj: tData?.data };
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tv.result);
    });
    } else {
      if (req.file) {
        const filesPath = [req.file];
        cs.dltFolder(filesPath);
      }
      util.sendApiRes(res, tv.result);
    }
  });
}

const putB2bOfrLtrCaseUpdate = (req, res) => {
  const vds = bOfrLtrCv.updateVldn(req);
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tv = bOfrLtrCv.tokenVldn(tData);
      if (tv.flag) {
        bOfrSrvc.putB2bOfrLtrCaseUpdate(req.params.recordId, req.body, tData.tokenData, (resObj) => {
          const apiRes = { ...resObj, userObj: tData?.data };
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tv.result);
    });
  } else util.sendApiRes(res, vds.result);
}

const getB2bOfrLtrStsLfcsList = (req, res) => {
  const vds = bOfrLtrCv.viewVldn(req);
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tv = bOfrLtrCv.tokenVldn(tData);
      if (tv.flag) {
        bOfrSrvc.getB2bOfrLtrStsLfcsList(req.params.recordId, tData.tokenData, (resObj) => {
          const apiRes = { ...resObj, userObj: tData?.data };
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tv.result);
    });
  } else util.sendApiRes(res, vds.result);
}

const putB2bOlpAprvUpdate = (req, res) => {
  const vds = bOfrLtrCv.viewVldn(req);
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tv = bOfrLtrCv.tokenVldn(tData);
      if (tv.flag) {
        bOfrSrvc.putB2bOlpAprvUpdate(req.params.recordId, tData.tokenData, (resObj) => {
          const apiRes = { ...resObj, userObj: tData?.data };
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tv.result);
    });
  } else util.sendApiRes(res, vds.result);
}

const putB2bOlPriorityUpdate = (req, res) => {
  const vds = bOfrLtrCv.updatePriorityVldn(req);
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tv = bOfrLtrCv.tokenVldn(tData);
      if (tv.flag) {
        bOfrSrvc.putB2bOlPriorityUpdate(req.params.recordId, req.body, tData.tokenData, (resObj) => {
          const apiRes = { ...resObj, userObj: tData?.data };
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tv.result);
    });
  } else util.sendApiRes(res, vds.result);
}

const postB2bOfrlTempCount = (req, res) => {
  bOfrSrvc.postB2bOfrlTempCount(req.body, (resObj) => {
    util.sendApiRes(res, resObj);
  });
}

const putB2bOfrLtrDelete = (req, res) => {  
  const vds = bOfrLtrCv.viewVldn(req);    
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tv = bOfrLtrCv.tokenVldn(tData);
      if (tv.flag) {
        bOfrSrvc.putB2bOfrLtrDelete(req.params.recordId, req.body, tData.tokenData, (resObj) => {
          const apiRes = { ...resObj, userObj: tData?.data };
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tv.result);
    });
  } else util.sendApiRes(res, vds.result);
}

module.exports = {
  apiServerStatus, postB2bOfrLtrCreate, getB2bOfrLtrsList, putB2bOfrLtrStatusUpdate,
  putB2bOfrLtrCaseUpdate, getB2bOfrLtrStsLfcsList, putB2bOlpAprvUpdate, putB2bOlPriorityUpdate,
  postB2bOfrlTempCount, putB2bOfrLtrDelete
};

const getFolderId = async (imgid) => {
  if (imgid) {
    return imgid;
  } else {
    const currNum = uuidv4();
    return currNum;
  }
}