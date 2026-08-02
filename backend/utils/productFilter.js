class ProductFilter {
  constructor(query, queryStr) {
    this.query = query;
    this.queryStr = queryStr;
  }

  search() {
    const keyword = this.queryStr.keyword
      ? {
          name: {
            $regex: this.queryStr.keyword,
            $options: "i",
          },
        }
      : {};

    this.query = this.query.find({ ...keyword });
    return this;
  }
  filter() {
  const queryObj = { ...this.queryStr };
  const excludedFields = ["keyword", "page", "limit"];
  excludedFields.forEach(el => delete queryObj[el]);

  const mongoQuery = {};

  for (const key in queryObj) {
    if (key.includes("[")) {
      const field = key.split("[")[0];       // rating
      const operator = key.match(/\[(.*)\]/)[1]; // gte

      if (!mongoQuery[field]) mongoQuery[field] = {};
      mongoQuery[field][`$${operator}`] = Number(queryObj[key]);
    } else {
      mongoQuery[key] = queryObj[key];
    }
  }

  this.query = this.query.find(mongoQuery);
  return this;
}
  pagination(resultPerPage) {
    const activePage = this.queryStr.page || 1;
    const skip = resultPerPage * (activePage - 1);
    this.query = this.query.limit(resultPerPage).skip(skip);
    return this;
  }
}

module.exports = ProductFilter;
