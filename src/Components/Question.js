import React, {Component} from "react";
import Options from "./Option";


class Question extends Component{
	render() {
		const {question, selectedOption, onOptionChange, onSubmit} = this.props;

		return(
			<div className="" onLoad={(Sname)=> prompt("enter the name")}>
				<h3>Question {question.id} :</h3>
				<h4 className="mt-2">{question.question} </h4>
				<form onSubmit={onSubmit} className="mt-2 mb-2">
					<Options
						options={question.options}
						selectedOption={selectedOption}
						onOptionChange={onOptionChange}
					/>
					<button type="submit" className="btn btn-danger mt-2">
						SUBMIT
					</button>
				</form>
				
			</div>
		)
	}
}

export default Question;
