// const Prodcut = require("../model/productModel");

// class ApiFilter {
//   constructor(query, queryObj) {
//     this.query = query;
//     this.queryObj = queryObj;
//   }
//   filter() {
//     const queryObj = { ...this.queryObj };
//     const excludedFields = ["page", "limit", "sort", "fields"];
//     excludedFields.forEach((el) => delete queryObj[el]);
//     let queryStr = JSON.stringify(queryObj);
//     queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, (match) => `$${match}`);
//     this.query = this.query.find(JSON.parse(queryStr));
//     return this;
//   }
//   sort() {
//     if (this.queryObj.sort) {
//       this.query = this.query.sort(this.queryObj.sort.split(",").join(" "));
//     }
//     return this;
//   }
//   fields() {
//     if (this.queryObj.fields) {
//       this.query = this.query.select(this.queryObj.fields.split(",").join(" "));
//     }
//     return this;
//   }
//   pagination() {
//     const page = Number(this.queryObj.page) || 1;
//     const limit = Number(this.queryObj.limit) || 100;
//     const skip = (page - 1) * limit;
//     this.query = this.query.skip(skip).limit(limit);
//     return this;
//   }
// }
// module.exports = ApiFilter;
