import React, { useEffect, useState } from 'react'
import FormContainer from '../FormContainer/FormConatiner'
import { serverUrl } from '../../helpers/Constants';
import axios from 'axios';
import DataTable from '../DataTable/DataTable';

const Container = () => {
    const [data, setData] = useState([]);
    const [reload, setReload] = useState(false);
    const updateReloadState = () => {
        setReload(true);
    };
    const fetchTableData = async () => {
        const response = await axios.get(`${serverUrl}/shortUrl`);
        console.log("The response /.mnnfrom server is : ", response);
        setData(response.data);
        setReload(false);
    };


    useEffect(() => {
        fetchTableData();
    }, [reload]);
    return (
        <div>
            <FormContainer updateReloadState={updateReloadState} />
            <DataTable updateReloadState={updateReloadState} data={data} />
        </div>
    )
}

export default Container