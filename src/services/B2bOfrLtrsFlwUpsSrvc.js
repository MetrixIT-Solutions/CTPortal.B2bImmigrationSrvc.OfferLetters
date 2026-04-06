/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const bOfrLtrsFlwUpDaoimpl = require('../daos/daosimpls/B2bOfrLtrsFlwUpsDaosImpl');
const bOfrLtrsFlwUpDao = require('../daos/B2bOfrLtrsFlwUpsDaos');

const postB2bOfrLtrsFlwupCreate = (reqBody, tData, callback) => {
  const obj = bOfrLtrsFlwUpDaoimpl.createFlwupObj(reqBody, tData);
  bOfrLtrsFlwUpDao.commonCreateFunc(obj, callback);
}

const getB2bOfrLtrsFlwupsList = (ol, tData, callback) => {
  const obj = bOfrLtrsFlwUpDaoimpl.flwupsListQry(ol, tData);
  bOfrLtrsFlwUpDao.getB2bH1BPtnFlwUpsList(obj, callback);
}

const putB2bOfrLtrsFlwupUpdate = (recordId, reqBody, tData, callback) => {
  const qry = bOfrLtrsFlwUpDaoimpl.getFlwUpQry(recordId, tData.b2b);
  const upObj = bOfrLtrsFlwUpDaoimpl.updateFlwUpQry(reqBody, tData);
  bOfrLtrsFlwUpDao.updateB2bPtnFlwUp(qry, upObj, callback);
}

module.exports = {
  postB2bOfrLtrsFlwupCreate, getB2bOfrLtrsFlwupsList, putB2bOfrLtrsFlwupUpdate
};

